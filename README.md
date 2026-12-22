# Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey

**English** | [简体中文](README.zh-CN.md)　·　[Project page](https://lzxinxinxin.github.io/MGPS_Survey/) · [Manuscript PDF](assets/manuscript.pdf) · [Search papers](https://lzxinxinxin.github.io/MGPS_Survey/#papers) · [Compare solvers](#reported-performance) · [Code and data](#code-and-data-availability) · [Citation](#citation)

Zhixin Liu · Guopeng Liu · Songze Li · Qiufeng Wang · Peijie Wang · [Tonghua Su](https://homepage.hit.edu.cn/tonghuasu) (corresponding author) · Cheng-Lin Liu

**Can a proof pass verification and still solve the wrong problem?** A solver can assign a length to the wrong segment and then reason correctly from that premise. It can also reach the right answer through an invalid step. We follow these two risks from diagram reading to evaluation.

- **Condition fidelity** asks whether the premises used by the solver faithfully represent the problem statement and diagram.
- **Deductive validity** asks whether each step follows from those premises and earlier conclusions under the applicable rules.

[![Fig. 2. How the survey connects condition extraction, reasoning, adaptation and evaluation](assets/figure-2.webp)](https://lzxinxinxin.github.io/MGPS_Survey/#overview)

[Fig. 1 · Motivation](assets/figure-1.webp) · [Fig. 3 · Solver workflows](assets/figure-3.webp) · [Fig. 4 · Timeline of methods](assets/figure-4.webp)

## Explore the literature

The [searchable collection](https://lzxinxinxin.github.io/MGPS_Survey/#papers) preserves all [248 numbered references](REFERENCES.md) in the manuscript. Search by reference number, title, author, method, benchmark, DOI or arXiv ID. Filter by section, year, venue or available resources and export the matching records as CSV or BibTeX. Open a record to find its bibliography entry in the PDF. The website also links each figure and all [six tables](https://lzxinxinxin.github.io/MGPS_Survey/#resources) to the corresponding manuscript pages.

| Section | Distinct references | Question |
| --- | ---: | --- |
| §2 Condition Extraction and Representation | 29 | How can a solver preserve a condition when matching text and diagram elements? |
| §3 Geometric Reasoning and Verification | 154 | Which component proposes a step, and what does the solver actually check? |
| §4 Model Adaptation | 59 | Do gains in solving accuracy carry over to diagram reading? |
| §5 Evaluation and Failure Attribution | 72 | What evidence distinguishes a misread condition from an invalid deduction? |

Of the 248 references, 152 date from 2025 or 2026. A reference can appear in several sections. The original search and screening logs are incomplete, so the counts describe only the cited literature, including background studies and general models.

[![Cited references by year and section](assets/plots/mgps-topics-count.svg)](https://lzxinxinxin.github.io/MGPS_Survey/#trends)

[Annual distribution](assets/plots/mgps-years.svg) · [Solving paradigms](assets/plots/mgps-solvers-count.svg) · [Counts by year](data/statistics.csv) · [Reference metadata](data/references.csv)

## Reported performance

| Comparison | Rows | Scores | Benchmarks | Files |
| --- | ---: | ---: | --- | --- |
| [Table 5](https://lzxinxinxin.github.io/MGPS_Survey/#performance) | 19 | 60 | Geometry3K, GeoQA, PGPS9K, MathVista-GPS | [CSV](data/performance.csv) · [LaTeX](data/performance.tex) |
| [Extended table](https://lzxinxinxin.github.io/MGPS_Survey/#extended) | 49 | 175 | The same four plus MathVerse multimodal testmini | [CSV](data/performance_extended.csv) · [LaTeX](data/performance_extended.tex) |

Table 5, *Reported Accuracy (%) of Geometry Solvers Across Benchmarks*, compares seven general-purpose models, five domain-adapted models and seven neuro-symbolic solvers. Each table draws on 12 studies. The tables overlap, and the supplement retains additional configurations such as G-LLaVA-7B.

**What do the two citations mean?** The method citation for GPT-5.2 links to [OpenAI’s system card [229]](https://lzxinxinxin.github.io/MGPS_Survey/#ref-229). The **Source** column links to [Wang et al. [14]](https://lzxinxinxin.github.io/MGPS_Survey/#ref-14), who report the three scores in their Table 6. Click any score to inspect its source and evaluation setting.

**What can we infer?** In the same study [14], GPT-5.2 scored higher than Qwen3-VL-32B on Geometry3K and PGPS9K but lower on GeoQA. The ranking changes across benchmarks. Differences in problem content and format prevent us from attributing that reversal to language alone. Under the [GeoGen protocol [179]](https://lzxinxinxin.github.io/MGPS_Survey/#ref-179), GeoGen-SFT-7B and InternVL2.5-8B scored 78.0% and 58.1% on GeoQA. [Diagnostic tests](https://lzxinxinxin.github.io/MGPS_Survey/#diagnostic) can help determine whether a gap reflects diagram reading, deduction or both.

Check the split, grading rules and inference budget before comparing results. The [data dictionary](data/README.md) explains the scoring labels and the `*` and `†` flags.

## Benchmarks

[Table 4](https://lzxinxinxin.github.io/MGPS_Survey/#benchmarks) lists 23 end-to-end entries. [Table 6](https://lzxinxinxin.github.io/MGPS_Survey/#diagnostic) lists 29 diagnostic entries. GeoLaux appears in both. Check the Sample, Partial and Preview labels before downloading a dataset. Each diagnostic entry contributes once to its specific combination of perception (P), deduction (D) and checking (C).

[![Diagnostic benchmarks by focus](assets/plots/mgps-diagnostic-coverage.svg)](https://lzxinxinxin.github.io/MGPS_Survey/#trends)

[Benchmark directory](data/benchmarks.csv) · [Diagnostic counts](data/coverage.csv)

## Code and data availability

**v1.0.2 · 22 December 2026** · [Downloads](https://lzxinxinxin.github.io/MGPS_Survey/#resources) · [Source data](data/) · [Data dictionary](data/README.md)

Open `index.html` or `zh.html` locally after extracting the repository. To rebuild the catalog, bibliography, CSV exports and descriptive counts, run the following commands from the repository root with Python 3.9 or later. Both scripts use the standard library.

```sh
python3 tools/build.py
python3 tools/check.py
```

The [checker](tools/check.py) compares generated files with a fresh build, checks the manuscript PDF and validates local links. The PDF, figures and LaTeX tables are maintained separately. The scripts process results from cited studies without rerunning the solvers.

## Updates and corrections

[Recent advances](https://lzxinxinxin.github.io/MGPS_Survey/#recent) use independent identifiers such as `R001`. Later additions leave manuscript numbering, tables and statistics unchanged. Open `tools/recent.html` locally, edit the list, download `recent.js` and replace `data/recent.js`. Both Python scripts preserve that file.

For [corrections or additions](https://github.com/lzxinxinxin/MGPS_Survey/issues), include a paper link. For a score, also provide the source table, test split and grading protocol. See the [change log](CHANGELOG.md) and [maintenance guide in Chinese](DEPLOY_ZH.md).

## Citation

[Survey BibTeX](citation.bib) · [Full bibliography](data/references.bib) · [Contact Tonghua Su](mailto:thsu@hit.edu.cn)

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

## License

The [MIT License](LICENSE) covers only the original website code and Python scripts. The manuscript, illustrations, emblem, bibliography, benchmark and performance data, and third-party materials remain outside its scope. See the [rights notice](NOTICE.md).
