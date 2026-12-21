# Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey

**Zhixin Liu · Guopeng Liu · Songze Li · Qiufeng Wang · Peijie Wang · [Tonghua Su](https://homepage.hit.edu.cn/tonghuasu) (corresponding author) · Cheng-Lin Liu**

[Project page](https://lzxinxinxin.github.io/-mgps-survey/) · [Paper PDF](assets/manuscript.pdf) · [Paper list](REFERENCES.md) · [BibTeX](data/references.bib) · [Benchmarks](#benchmarks) · [Citation](#citation) · [中文维护指南](DEPLOY_ZH.md)

This repository accompanies the December 2026 manuscript. It links the survey’s references to the sections that cite them, the benchmark tasks they describe and the studies that report solver accuracy.

## Two questions about a solution

- **Condition fidelity.** Do the solver’s premises match what the statement and diagram specify?
- **Deductive validity.** Does each step follow from the available premises and the applicable rules?

A proof checker can verify a deduction from a misread premise. A solver can also reach the correct answer through an unjustified step. The survey examines how these failures arise and what different evaluation procedures can detect.

[![Survey organization](assets/figure-2.webp)](https://lzxinxinxin.github.io/-mgps-survey/#overview)

[Motivation and problem map](assets/figure-1.webp) · [Solver workflows](assets/figure-3.webp) · [Timeline of representative methods](assets/figure-4.webp)

## Explore the literature

Browse [the searchable collection](https://lzxinxinxin.github.io/-mgps-survey/#papers) or [all 247 numbered references](REFERENCES.md). Search by citation number, title, author, solver, benchmark, DOI or arXiv ID. The website exports filtered results as CSV or BibTeX.

| Manuscript section | Distinct cited references | Coverage |
| --- | ---: | --- |
| §2 Condition Extraction and Representation | 29 | Diagram and text parsing, alignment and representations |
| §3 Geometric Reasoning and Verification | 154 | Symbolic, neural and neuro-symbolic methods |
| §4 Model Adaptation | 59 | Training data, objectives, schedules and model merging |
| §5 Evaluation and Failure Attribution | 72 | End-to-end scores, performance comparisons and diagnostic tasks |

These counts overlap. Each reference contributes once to each section where it appears. The collection includes background work and general models. The original search and screening logs were incomplete, so the figures describe this bibliography only. The website release date does not establish a literature search cutoff.

[![References by section and year](assets/plots/mgps-topics-count.svg)](https://lzxinxinxin.github.io/-mgps-survey/#trends)

[Annual distribution](assets/plots/mgps-years.svg) · [Solver sections](assets/plots/mgps-solvers-count.svg) · [Counts by year](data/statistics.csv) · [Reference metadata](data/references.csv)

## Reported performance

[Explore the interactive comparisons](https://lzxinxinxin.github.io/-mgps-survey/#performance)

| Comparison | Rows | Reported scores | Benchmarks | Files |
| --- | ---: | ---: | --- | --- |
| Manuscript Table 5 | 20 | 64 | Geometry3K, GeoQA, PGPS9K, MathVista-GPS | [CSV](data/performance.csv) · [LaTeX](data/performance.tex) |
| Web supplement | 49 | 175 | The same four plus MathVerse multimodal testmini | [CSV](data/performance_extended.csv) · [LaTeX](data/performance_extended.tex) |

Table 5 groups general-purpose models, domain-adapted models and neuro-symbolic solvers. The extended table separates proprietary and open-weight general-purpose models from specialized models and solvers. The two tables overlap. Each row cites one reporting study. The method and source citations can differ.

Use matched test splits, grading protocols and inference budgets when comparing scores. Select a value to inspect available source details. The extended table preserves the authors’ flags for unconfirmed retesting (*) and values inconsistent with rounding a single equally weighted count at the reported test size (†). These are reported results. No experiments were rerun for this website.

## Benchmarks

[Browse the benchmark directory](https://lzxinxinxin.github.io/-mgps-survey/#benchmarks) · [Download all entries](data/benchmarks.csv) · [Diagnostic coverage](data/coverage.csv)

Table 4 contains 23 end-to-end entries. Table 6 covers 29 diagnostic entries. GeoLaux occurs in both. A blank data URL means the manuscript provided no direct public link. The diagnostic plot groups benchmarks by their exact combination of perception (P), deduction (D) and checking (C).

[![Diagnostic benchmarks](assets/plots/mgps-diagnostic-coverage.svg)](https://lzxinxinxin.github.io/-mgps-survey/#trends)

## Updates and corrections

The manuscript snapshot keeps its original reference numbers. Later work appears separately under **Recent advances** and uses R identifiers. For corrections or additions, please provide the original paper link and, for scores, the reporting paper, table number, test split and grading procedure. See the [release notes](CHANGELOG.md).

The static site runs without a build step. Open `index.html` locally or publish the repository root with GitHub Pages. Use `tools/recent.html` locally to manage additional papers. Changes take effect after you replace `data/recent.js` and push the file. For changes to the manuscript JSON files, run `python3 tools/build.py` and check the corresponding text, static previews and LaTeX tables. See [the maintenance guide](DEPLOY_ZH.md).

## Citation

```bibtex
@unpublished{liu2026mgps,
  title  = {Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey},
  author = {Liu, Zhixin and Liu, Guopeng and Li, Songze and Wang, Qiufeng and
            Wang, Peijie and Su, Tonghua and Liu, Cheng-Lin},
  year   = {2026},
  note   = {Manuscript},
  url    = {https://lzxinxinxin.github.io/-mgps-survey/}
}
```

Questions about the manuscript may be directed to [Tonghua Su](mailto:thsu@hit.edu.cn).

