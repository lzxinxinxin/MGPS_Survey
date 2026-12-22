# Survey data

[Project](https://lzxinxinxin.github.io/MGPS_Survey/) · [Manuscript](../assets/manuscript.pdf) · [Read the code](../tools/build.py)

The unit of the bibliography is a numbered entry in the manuscript. These entries include general models and background literature. A complete search and screening log is unavailable. Counts describe this bibliography and its coverage of sections.

## Sources and files

| Input | Contents | Derived files |
| --- | --- | --- |
| [references.json](references.json) | 247 bibliographic records with original citation keys, section assignments, aliases, identifiers and link provenance | [CSV](references.csv), [BibTeX](references.bib), [numbered list](../REFERENCES.md) |
| [sections.json](sections.json) | 49 section and subsection labels, including the introduction and conclusion | [Annual counts](statistics.csv) with the reference assignments |
| [tables.json](tables.json) | The records below, split into `main`, `extended` and `benchmarks` | [Table 5](performance.csv), [extended](performance_extended.csv), [benchmarks](benchmarks.csv), [coverage](coverage.csv) |
| [recent.js](recent.js) | Later papers maintained independently in the [editor](../tools/recent.html) | Shown in [Recent advances](https://lzxinxinxin.github.io/MGPS_Survey/#recent) only |

The website reads `catalog.js`, generated from all three JSON sources. Keep it in sync by running `python3 tools/build.py` from the repository root. Use the [survey citation](../citation.bib) to cite this survey. The full bibliography supplies the BibTeX keys used by the two LaTeX files.

## Interpreting the performance files

- [Table 5](performance.tex), p. 12. The 20 rows contain 64 numerical values from 12 studies. The MathVista heading denotes its GPS subset.
- [Extended comparison](performance_extended.tex). The 49 rows contain 175 values across five benchmarks. MathVerse refers to the multimodal testmini split. This supplement overlaps with Table 5. It includes multiple configurations of some models.
- `Method ref` identifies a model or method where a citation is available. `Source ref` and `Source table` identify the study and table reporting the row. Follow the source link to check split, budget, prompts and scoring before comparing results. One study can report more than one setting. The column order can differ from the source.
- Values are percentages. An empty cell or a dash means no retained score. Zero is a numerical result. No missing scores were imputed. A row may report fewer than three benchmarks in the printed table.
- `Matched extended row` records a match by source and rounded scores. Read `Notes` for available protocol details. The `Protocol URL` field gives an additional direct anchor where supplied. For AutoGPS [28], [Table 7, Refine@5](https://openreview.net/pdf?id=PVtZnUh04m#page=21) reports completion accuracy. The survey orders the datasets as Geometry3K, GeoQA, PGPS9K.
- In the supplement, 11 rows carry an asterisk for unconfirmed retesting and 8 scores carry a dagger for a rounding discrepancy under a single unweighted test count. These flags identify limits on interpretation. All reported scores have been retained.
- Both LaTeX files use `tabularray` and `xcolor`. The two floats have distinct labels. Insert them with the bibliography enabled in the manuscript project.

## Benchmarks and counts

Table 4 on p. 11 lists 23 end-to-end entries. Table 6 on p. 14 lists 29 diagnostic entries. GeoLaux appears in both. An empty dataset URL means the paper did not supply a direct link. The data directory contains metadata, while benchmark files remain with the original providers.

In `coverage.csv`, P, D and C denote perception, deduction and checking. Each benchmark contributes once to its exact combination. In `statistics.csv`, a paper counts once per section in which it appears. Section totals can overlap. Years follow the cited publication records. The displayed first time bin groups years through 2020.

The 247 reference links have a source field. Of these, 194 use manuscript information, 51 use records from an earlier version of the project page and two use OpenAI system cards. External sites may change.

See the [rights notice](../NOTICE.md) for the scope of the code license.
