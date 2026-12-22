# Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey

**Zhixin Liu · Guopeng Liu · Songze Li · Qiufeng Wang · Peijie Wang · [Tonghua Su](https://homepage.hit.edu.cn/tonghuasu) (corresponding author) · Cheng-Lin Liu**

[Project page](https://lzxinxinxin.github.io/MGPS_Survey/) · [Paper PDF](assets/manuscript.pdf) · [Code and data](#code-and-data-availability) · [Paper list](REFERENCES.md) · [Bibliography](data/references.bib) · [Benchmarks](#benchmarks) · [Citation](#citation) · [中文维护指南](DEPLOY_ZH.md)

The **v1.0.0** collection follows the 20-page December 2026 manuscript. Explore its 247 references, trace a score to the paper that reports it, or find a benchmark for a specific geometric reasoning task.

## What can a correct answer tell us?

- **Condition fidelity.** Do the solver’s premises match what the statement and diagram specify?
- **Deductive validity.** Does each step follow from the available premises and the applicable rules?

A proof checker can accept a deduction from a misread premise. An unjustified step can also lead to a correct answer. We examine how these errors arise and which checks can detect them.

[![Survey organization](assets/figure-2.webp)](https://lzxinxinxin.github.io/MGPS_Survey/#overview)

[Motivation and problem map](assets/figure-1.webp) · [Solver workflows](assets/figure-3.webp) · [Timeline of representative methods](assets/figure-4.webp)

## Explore the literature

Browse [the searchable collection](https://lzxinxinxin.github.io/MGPS_Survey/#papers) or [all 247 numbered references](REFERENCES.md). Search by citation number, title, author, solver, benchmark, DOI or arXiv ID. The website exports filtered results as CSV or BibTeX.

| Manuscript section | Distinct cited references | Coverage |
| --- | ---: | --- |
| §2 Condition Extraction and Representation | 29 | Diagram and text parsing, alignment and representations |
| §3 Geometric Reasoning and Verification | 154 | Symbolic, neural and neuro-symbolic methods |
| §4 Model Adaptation | 59 | Training data, objectives, schedules and model merging |
| §5 Evaluation and Failure Attribution | 72 | End-to-end scores, performance comparisons and diagnostic tasks |

These counts overlap. Each reference contributes once to each section where it appears. The collection includes background work and general models. The original search and screening logs were incomplete, so the figures describe this bibliography only. The snapshot date records when this collection was prepared.

[![References by section and year](assets/plots/mgps-topics-count.svg)](https://lzxinxinxin.github.io/MGPS_Survey/#trends)

[Annual distribution](assets/plots/mgps-years.svg) · [Solver sections](assets/plots/mgps-solvers-count.svg) · [Counts by year](data/statistics.csv) · [Reference metadata](data/references.csv)

## Reported performance

[Table 5](https://lzxinxinxin.github.io/MGPS_Survey/#performance) · [Extended table](https://lzxinxinxin.github.io/MGPS_Survey/#extended) · [Source notes](data/README.md)

| Comparison | Rows | Reported scores | Benchmarks | Files |
| --- | ---: | ---: | --- | --- |
| Manuscript Table 5 | 20 | 64 | Geometry3K, GeoQA, PGPS9K, MathVista-GPS | [CSV](data/performance.csv) · [LaTeX](data/performance.tex) |
| Web supplement | 49 | 175 | The same four plus MathVerse multimodal testmini | [CSV](data/performance_extended.csv) · [LaTeX](data/performance_extended.tex) |

Table 5 groups general-purpose models, domain-adapted models and neuro-symbolic solvers. The extended table separates proprietary and open-weight general-purpose models from specialized models and solvers. The two tables overlap. Table 5 draws on 12 reporting studies. The reference next to each method identifies the model or solver, while the Source column identifies the study that reported the scores.

Use matched test splits, grading protocols and inference budgets when comparing scores. Select a value to inspect available source details. In the extended table, an asterisk marks baselines whose retesting was unconfirmed. A dagger marks percentages incompatible with rounding a single unweighted count at the reported test size.

## Benchmarks

[Browse the benchmark directory](https://lzxinxinxin.github.io/MGPS_Survey/#benchmarks) · [Download all entries](data/benchmarks.csv) · [Diagnostic coverage](data/coverage.csv)

Table 4 contains 23 end-to-end entries. Table 6 covers 29 diagnostic entries. GeoLaux occurs in both. A blank data URL means the manuscript provided no direct public link. The diagnostic plot groups benchmarks by their exact combination of perception (P), deduction (D) and checking (C).

[![Diagnostic benchmarks](assets/plots/mgps-diagnostic-coverage.svg)](https://lzxinxinxin.github.io/MGPS_Survey/#trends)

## Code and data availability

The [data directory](data/) contains bibliographic records, section assignments, benchmark metadata and performance results transcribed from the cited studies. [Download the tables](https://lzxinxinxin.github.io/MGPS_Survey/#resources) or review the [data dictionary](data/README.md).

The [Python script](tools/build.py) generates the offline catalog, reference list, CSV and BibTeX exports, and descriptive counts from three JSON files. It uses Python 3.9 or later and the standard library. Run these commands at the repository root.

```sh
python3 tools/build.py
python3 tools/check.py
```

The checker compares the generated files with a fresh build in a temporary directory, validates the paper snapshot and checks local links. Both scripts leave `data/recent.js` unchanged. The website runs directly from `index.html`. The manuscript, LaTeX tables and figure assets are supplied separately from the generated exports. No solver experiments were rerun to create the site.

## Updates and corrections

The manuscript snapshot keeps its original reference numbers. Later work appears separately under [Recent advances](https://lzxinxinxin.github.io/MGPS_Survey/#recent) and uses R identifiers. For corrections or additions, please provide the original paper link and, for scores, the reporting paper, table number, test split and grading procedure. See the [release notes](CHANGELOG.md) and [version history](https://github.com/lzxinxinxin/MGPS_Survey/releases).

Add subsequent publications with the local [editor](tools/recent.html). Download the complete list as `recent.js`, replace `data/recent.js`, and check the list locally before committing. See the [maintenance guide](DEPLOY_ZH.md).

## Citation

[Download the survey citation](citation.bib) · [Download all 247 references](data/references.bib)

```bibtex
@unpublished{liu2026mgps,
  title  = {Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey},
  author = {Liu, Zhixin and Liu, Guopeng and Li, Songze and Wang, Qiufeng and
            Wang, Peijie and Su, Tonghua and Liu, Cheng-Lin},
  year   = {2026},
  note   = {Manuscript},
  url    = {https://lzxinxinxin.github.io/MGPS_Survey/}
}
```

Questions about the manuscript may be directed to [Tonghua Su](mailto:thsu@hit.edu.cn).

## License

The [MIT License](LICENSE) covers the original website code and Python scripts only. The manuscript, figures, emblem, research data and third-party materials are excluded. See [NOTICE.md](NOTICE.md) for the exact scope.
