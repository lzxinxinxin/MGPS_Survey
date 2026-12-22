"""Offline checks for the v1.0.0 paper snapshot, run with Python 3.9+."""

from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = "https://lzxinxinxin.github.io/MGPS_Survey/"
REPO = "https://github.com/lzxinxinxin/MGPS_Survey"
PDF_SHA = "4e5d6e393ed00176c65e9bf0cd0195524a93ecb2a78f4579b9ef7eb73bcd3e0c"
EXPORTS = ["REFERENCES.md"] + [
    f"data/{name}" for name in (
        "references.csv", "references.bib", "benchmarks.csv", "statistics.csv",
        "coverage.csv", "performance.csv", "performance_extended.csv", "catalog.js"
    )
]


def check(ok, message):
    if not ok:
        raise SystemExit("CHECK FAILED: " + message)


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def ensure_reproducible():
    with TemporaryDirectory() as tmp:
        staging = Path(tmp)
        (staging / "data").mkdir()
        (staging / "tools").mkdir()
        for name in ["tools/build.py", "data/tables.json", "data/references.json", "data/sections.json"]:
            shutil.copyfile(ROOT / name, staging / name)
        subprocess.run([sys.executable, "tools/build.py"], cwd=staging, check=True)
        for name in EXPORTS:
            # Universal newline handling keeps the test portable across Git clients.
            check(read(name) == (staging / name).read_text(encoding="utf-8"),
                  name + " is stale. Run tools/build.py and review the changes.")


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            check(attr["id"] not in self.ids, "Duplicate HTML id " + attr["id"])
            self.ids.add(attr["id"])
        for key in ("href", "src"):
            if key in attr:
                self.urls.append(attr[key])


def verify_links():
    pages = {}
    for name in ("index.html", "tools/recent.html"):
        page = Links()
        page.feed(read(name))
        pages[(ROOT / name).resolve()] = page
    for path, page in pages.items():
        for url in page.urls:
            u = urlsplit(url)
            if u.scheme or u.netloc:
                continue
            dest = (path.parent / unquote(u.path)).resolve() if u.path else path
            check(dest.is_file() and ROOT in dest.parents, f"Missing resource {url}")
            if u.fragment and dest in pages:
                check(u.fragment in pages[dest].ids or u.fragment in {"extended", "diagnostic", "recent"}
                      or re.fullmatch(r"ref-\d+", u.fragment), f"Missing section {url}")
    for name in ("README.md", "DEPLOY_ZH.md", "data/README.md", "NOTICE.md", "REFERENCES.md"):
        for url in re.findall(r"\]\(([^)\s]+)\)", read(name)):
            part = urlsplit(url)
            if not part.scheme and part.path:
                check(((ROOT / name).parent / unquote(part.path)).exists(), f"{name} links to {url}")
    for name in ("README.md", "index.html", "CITATION.cff"):
        check(PAGES in read(name) and REPO in read(name), "Check canonical links in " + name)
    check(REPO in read("config.js") and PAGES in read("tools/build.py"), "Wrong project configuration")
    for name in ("README.md", "index.html"):
        check(read("citation.bib").strip() in read(name), "Citation differs in " + name)
    old_slug = "-" + "mgps-survey"
    for p in ROOT.rglob("*"):
        if p.is_file() and not set(p.relative_to(ROOT).parts).intersection({".git", "__pycache__", "node_modules"}):
            if p.suffix in {".js", ".py", ".json", ".md", ".html", ".cff", ".bib", ".csv", ".tex", ".svg"}:
                check(old_slug not in read(p).lower(), "Obsolete project URL in " + str(p))


def check_recent(refs):
    raw = read("data/recent.js").lstrip("\ufeff").strip()
    raw = re.sub(r"^(?://[^\r\n]*[\r\n]+\s*)+", "", raw)
    match = re.fullmatch(r"window\.MGPS_RECENT\s*=\s*(\[.*\])\s*;?\s*"
                         r"(?:window\.MGPS_RECENT_NEXT\s*=\s*(\d+)\s*;?)?", raw, re.S)
    check(match, "Download a fresh recent.js from tools/recent.html.")
    recent = json.loads(match[1])
    ids = set()
    seen = set()

    def identities(item):
        ids = set()
        for key in ("title", "doi", "arxiv"):
            val = " ".join(item.get(key, "").casefold().split())
            if key == "arxiv":
                val = re.sub(r"v\d+$", "", val)
            if val:
                ids.add((key, val))
        return ids

    for ref in refs:
        seen.update(identities(ref))
    for row in recent:
        key = row["key"]
        check(re.fullmatch(r"R\d{3,8}", key) and int(key[1:]) > 0 and key not in ids,
              "Check recent identifier " + key)
        check(all(row.get(k) for k in ("title", "authors", "venue", "year", "url", "sections"))
              and set(row["sections"]) <= {"2", "3", "4", "5"}, "Missing recent fields for " + key)
        check(not seen.intersection(identities(row)), "Duplicate recent paper " + key)
        seen.update(identities(row))
        ids.add(key)
    if match[2]:
        check(int(match[2]) > max([int(i[1:]) for i in ids] + [0]), "Check next R identifier.")
    return len(recent)


def main():
    check(sha256((ROOT / "assets/manuscript.pdf").read_bytes()).hexdigest() == PDF_SHA,
          "PDF changed. Reconcile the manuscript and data before updating the expected SHA-256.")
    ensure_reproducible()
    verify_links()
    refs = json.loads(read("data/references.json"))
    tables = json.loads(read("data/tables.json"))
    refmap = {r["id"]: r for r in refs}
    check(list(refmap) == list(range(1, 248)) and len(refs) == 247, "Manuscript numbering changed")
    check(len({r["key"] for r in refs}) == 247, "Duplicate citation key")
    check(all(r["url"].startswith("https://") for r in refs), "Incomplete reference link")
    counts = [sum(any(s.split(".")[0] == k for s in r["sections"]) for r in refs) for k in "2345"]
    check(counts == [29, 154, 59, 72], "Check section counts")
    check(sum(r["year"] in (2025, 2026) for r in refs) == 151, "Check publication years")
    check(Counter(b["kind"] for b in tables["benchmarks"]) == {"End-to-end": 23, "Diagnostic": 29},
          "Review benchmark data")
    for kind, rows, total, name in [("main", 20, 64, "performance"), ("extended", 49, 175, "performance_extended")]:
        t = tables[kind]
        check(len(t) == rows and sum(v is not None for r in t for v in r["scores"]) == total,
              "Unexpected dimensions in " + kind)
        check(len({r["source"] for r in t}) == 12, "Review sources in " + kind)
        tex = read("data/" + name + ".tex")
        check("{tab:" + name + "}" in tex, "LaTeX label " + name)
        tex_rows = [line for line in tex.splitlines() if " & " in line and r"\cite" in line]
        check(len(tex_rows) == rows, "Unexpected LaTeX row count " + kind)
        for row, line in zip(t, tex_rows):
            check(row["source"] in refmap and row["location"], "Invalid reporting source " + row["name"])
            check(all(v is None or 0 <= v <= 100 for v in row["scores"]), "Invalid score")
            cells = line.split(" & ")
            check(refmap[row["source"]]["key"] in cells[-1], "Check LaTeX source " + row["name"])
            if kind == "main" and row["method"]:
                check(refmap[row["method"]]["key"] in cells[0], "Check method " + row["name"])
            for idx, val in enumerate(row["scores"]):
                cell = cells[idx + 1].strip()
                num = re.match(r"\d+(?:\.\d+)?", cell)
                check((val is None and cell == r"\textendash") or (num and float(num[0]) == val),
                      "Check LaTeX score " + row["name"] + " column " + str(idx + 1))
    n = check_recent(refs)
    print(f"OK: manuscript, authors' citation, local links and exports. {n} independent recent papers.")
    print("External server availability and original solver experiments are outside this check.")


if __name__ == "__main__":
    main()
