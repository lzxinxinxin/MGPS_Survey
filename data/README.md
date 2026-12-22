# Survey data

**English** | [简体中文](README.zh-CN.md)　·　[Repository](../README.md) · [Project page](https://lzxinxinxin.github.io/MGPS_Survey/) · [Manuscript](../assets/manuscript.pdf) · [Download options](https://lzxinxinxin.github.io/MGPS_Survey/#resources)

**v1.0.2 · 22 December 2026** covers the numbered bibliography and Tables 4–6 of *Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey*. The extended performance table is a web supplement. Reported scores come from the cited studies.

## Files and provenance

| Editable input | Contents | Derived files |
| --- | --- | --- |
| [references.json](references.json) | 248 numbered references with citation keys, aliases, section assignments and link sources | [CSV](references.csv) · [BibTeX](references.bib) · [Reference list](../REFERENCES.md) |
| [sections.json](sections.json) | 49 headings, including the introduction and conclusion | [Counts by year and section](statistics.csv) from the references |
| [tables.json](tables.json) | `main`, `extended` and `benchmarks` records | [Table 5](performance.csv) · [Supplement](performance_extended.csv) · [Benchmarks](benchmarks.csv) · [Diagnostic counts](coverage.csv) |
| [recent.js](recent.js) | Independent list of papers added after the manuscript snapshot | [Recent advances](https://lzxinxinxin.github.io/MGPS_Survey/#recent) only |

The [build script](../tools/build.py) combines the three JSON files into `catalog.js` for both language versions of the website. The CSV exports use UTF-8. From the repository root, run `python3 tools/build.py` and then `python3 tools/check.py`. Update the LaTeX tables and figure files separately.

The new citation for the GPT-5.2 system card is [229]. Entries [229]–[247] in the previous version are now [230]–[248]. Use citation keys to match records across versions. The separate `R` series does not affect manuscript numbering.

The unit of the bibliography is one numbered reference. Each reference contributes once to every section in which it appears, including citations in subsections and tables. Section totals can overlap. Years follow the bibliography. The plots group years through 2020 in one bin. The original search and screening logs are incomplete, so the counts describe this collection only.

`Link source` records where each reference URL came from. Sources include manuscript identifiers, earlier project records and primary sources such as OpenAI system cards. External destinations may change.

The website provides additional reading copies for [107], [108], [151], [172] and [191] where the primary venue page may require browser verification or be unavailable. These links lead to preprints or an author-hosted PDF. They do not change the original citation or reported scores.

## How to read the scores

| File | Rows | Scores | Scope |
| --- | ---: | ---: | --- |
| [Table 5](performance.csv) · [LaTeX](performance.tex) | 19 | 60 | Geometry3K, GeoQA, PGPS9K and the geometry problem-solving subset of MathVista |
| [Supplement](performance_extended.csv) · [LaTeX](performance_extended.tex) | 49 | 175 | The same four and MathVerse multimodal testmini, which also covers other topics |

The title of Table 5 is *Reported Accuracy (%) of Geometry Solvers Across Benchmarks*. Each table draws on 12 studies. Rows represent reported configurations, which can appear in both tables. The supplement also retains G-LLaVA-7B. Each numerical entry is an accuracy percentage. An empty score cell in CSV or a dash in the table means no score was retained.

- `Method ref` points to a model or method when the manuscript supplies a citation. `Source ref`, `Source URL` and `Source table` identify the paper and table that report the row. For GPT-5.2, [229] identifies the model. The baseline scores come from Table 6 in [14]. The same paper can report several protocols.
- `Scoring` distinguishes choice, numeric, completion, model-judged and task-specific evaluation. “Unspecified” means details are incomplete. Check `Notes` and the source for test split, answer format, grading rules and inference budget.
- `Matched extended row` identifies an overlapping row by source and rounded scores. `Protocol URL` points to a specific protocol where available. For example, AutoGPS [28] uses [Table 7, Refine@5](https://proceedings.iclr.cc/paper_files/paper/2026/file/cd476d01692c508ddf1cb43c6279a704-Paper-Conference.pdf#page=21). The survey places GeoQA before PGPS9K and preserves the corresponding values.
- In the supplement, `*` flags 11 rows for which retesting was unconfirmed. `†` flags 8 scores that cannot be obtained by rounding a single unweighted accuracy at the reported test size. The CSV identifies the affected benchmark columns.
- Both LaTeX files use `tabularray` and `xcolor`. The [full bibliography](references.bib) supplies the citation keys. To cite the survey itself, use [citation.bib](../citation.bib).

## Benchmark fields

The [benchmark directory](benchmarks.csv) combines 23 end-to-end entries from Table 4 with 29 diagnostic entries from Table 6. GeoLaux appears in both. `ref` is the manuscript reference number. `paperUrl` points to a paper, and `url` points to the recorded data resource when available. A blank data link can indicate access by request or a missing verified public link. Check `accessLabel` and `notes` before downloading. Sample, Preview and Partial flag the scope of a linked release. Data denotes a resource link without a more specific label. The size in the table refers to the study’s reported scope, which can differ from the accessible subset. Dataset files remain with their providers. For example, the two GeoLaux entries link to the same sample. The CMMaTH link provides partial data, and the GeoVAD-Bench link provides a preview.

| Field | Codes and interpretation |
| --- | --- |
| Table 4 · `lang`, `geometry` | EN, ZH, HI denote English, Chinese and Hindi. P, S, A, U denote plane, solid, analytic and unspecified geometry. |
| Table 4 · `task`, `response` | G, M, Sci and TP denote geometry, mathematics, science and theorem proving. MC and FR denote multiple choice and free response. |
| Table 4 · `origin` | C, R and G denote collected, reused and generated data. Several labels may apply. |
| Table 6 · `input` | T text, D diagram, C candidate or prior response, A auxiliary text or diagram, R reference answer, solution or rubric, K visual keypoints. Parentheses indicate optional or comparative inputs. |
| Table 6 · `focus` | P perception and parsing, D deduction and auxiliary construction, C solution and proof checking. Each row contributes once to its exact label combination in [coverage.csv](coverage.csv). |

`size` follows the reported unit and split. Broader benchmarks can include non-geometry tasks. MathVerse and DynaMath count expanded variants. Some diagnostic entries count images, candidate solutions or pairs.

See the [rights notice](../NOTICE.md) for reuse terms. Cite the original reporting studies when using their results.
