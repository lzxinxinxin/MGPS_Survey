"""Offline checks for the v1.0.2 paper snapshot, run with Python 3.9+."""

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
PDF_SHA = "2598ae8721f1acdc911f735c1a746029b5d11729939f5bac3df357aaf955cf71"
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
    for name in ("index.html", "zh.html", "tools/recent.html"):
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
    for name in ("README.md", "README.zh-CN.md", "DEPLOY_ZH.md", "data/README.md", "data/README.zh-CN.md", "NOTICE.md", "REFERENCES.md"):
        for url in re.findall(r"\]\(([^)\s]+)\)", read(name)):
            part = urlsplit(url)
            if not part.scheme and part.path:
                check(((ROOT / name).parent / unquote(part.path)).exists(), f"{name} links to {url}")
    for name in ("README.md", "README.zh-CN.md", "index.html", "zh.html", "CITATION.cff"):
        check(PAGES in read(name) and REPO in read(name), "Check canonical links in " + name)
    check(REPO in read("config.js") and PAGES in read("tools/build.py"), "Wrong project configuration")
    for name in ("README.md", "index.html", "zh.html", "README.zh-CN.md"):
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
    idx = json.loads(read("pdf-pages.js").split("window.MGPS_PAGES = ",1)[1].strip().rstrip(";"))
    check(set(idx["refs"]) == {r["key"] for r in refs}, "PDF reference key mismatch")
    check(all(16 <= page <= 20 for page in idx["refs"].values()), "Reference page out of range")
    for lang, target in [("index.html", "zh.html"), ("zh.html","index.html")]:
        page = read(lang)
        check('href="' + target + '"' in page, "Missing language switch")
        for what, pages in [("figs", [1,3,5,7]), ("tabs", [2,8,10,11,12,14])]:
            check(pages == idx[what], "Incorrect PDF page map")
            for num in pages:
                check(f'#page={num}"' in page, f"Missing PDF page {num} on {lang}")
    for row in tables["benchmarks"]:
        check(bool(row["accessLabel"]) == bool(row["url"]), "Data label mismatch " + row["name"])
        check(row["ref"] in refmap, "Unknown benchmark reference")
    for record in refs:
        for key in ("url","code"):
            link=record[key]
            if link:
                parsed=urlsplit(link)
                check(parsed.scheme == "https" and parsed.hostname and not re.search(r"[\s<>]",link), "Malformed link for " + record["key"])
    check(list(refmap) == list(range(1, 249)) and len(refs) == 248, "Manuscript numbering changed")
    check(len({r["key"] for r in refs}) == 248, "Duplicate citation key")
    check(all(r["url"].startswith("https://") for r in refs), "Incomplete reference link")
    counts = [sum(any(s.split(".")[0] == k for s in r["sections"]) for r in refs) for k in "2345"]
    check(counts == [29, 154, 59, 72], "Check section counts")
    check(sum(r["year"] in (2025, 2026) for r in refs) == 152, "Check publication years")
    check(Counter(b["kind"] for b in tables["benchmarks"]) == {"End-to-end": 23, "Diagnostic": 29},
          "Review benchmark data")
    for kind, rows, total, name in [("main", 19, 60, "performance"), ("extended", 49, 175, "performance_extended")]:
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
    check(refmap[229]['key'] == 'openai2025gpt52' and refmap[14]['key'] == 'cn027',
          "GPT-5.2 model/source citation changed")
    check(refmap[230]['key'] == 'cn201' and refmap[247]['key'] == 'cn214',
          "Check the renumbered diagnostic citations")
    check(sum(r['year'] == 2025 for r in refs) == 65 and sum(r['year'] == 2026 for r in refs) == 87,
          "Check the annual counts")
    for mode in ['main', 'extended']:
        gpt = [r for r in tables[mode] if r['name'] == 'GPT-5.2']
        check(len(gpt) == 1 and gpt[0]['method'] == 229 and gpt[0]['source'] == 14
              and gpt[0]['scores'][:4] == [84.5,55.3,78.1,None], 'GPT-5.2 score mismatch')
        check(any(r['name'] == 'G-LLaVA-7B' for r in tables[mode]) == (mode=='extended'),
              'G-LLaVA-7B belongs in the supplement only')
    check('Reported Accuracy (\\%) of Geometry Solvers Across Benchmarks' in read('data/performance.tex'),
          "Wrong Table 5 caption")
    for page in ('index.html','zh.html'):
        text = read(page)
        for marker in ('248','61.3%', '1.0.2', '#ref-229', '#ref-14', '· 19', '· 49'):
            check(marker in text, 'Check '+marker+' in '+page)
        check('GPT-5.2-1211' not in text, 'Remove the dated model suffix')
    n = check_recent(refs)
    print(f"OK: manuscript, authors' citation, local links and exports. {n} independent recent papers.")
    print("External server availability and original solver experiments are outside this check.")


if __name__ == "__main__":
    main()
