# 综述数据说明

[English](README.md) | **简体中文**　·　[仓库说明](../README.zh-CN.md) · [中文主页](https://lzxinxinxin.github.io/MGPS_Survey/zh.html) · [论文 PDF](../assets/manuscript.pdf) · [资源下载](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#resources)

**v1.0.2 · 2026 年 12 月 22 日** 对应综述 *Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey* 的参考文献及表 4 至表 6。扩展性能表为网页补充材料。分数来自所引研究。

## 文件与来源

| 可编辑文件 | 内容 | 生成文件 |
| --- | --- | --- |
| [references.json](references.json) | 248 条参考文献的编号、引用键、别名、引用章节和链接来源 | [CSV](references.csv) · [BibTeX](references.bib) · [编号列表](../REFERENCES.md) |
| [sections.json](sections.json) | 包含引言和结论在内的 49 个章节标题 | 结合文献信息生成的[年度与章节统计](statistics.csv) |
| [tables.json](tables.json) | 正文表 `main`、扩展表 `extended` 和评测基准 `benchmarks` | [表 5](performance.csv) · [扩展表](performance_extended.csv) · [基准目录](benchmarks.csv) · [诊断统计](coverage.csv) |
| [recent.js](recent.js) | 论文版本确定后独立维护的新增文献 | 仅在[后续新增文献](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#recent)中展示 |

[构建脚本](../tools/build.py)将三个 JSON 文件合并为中英文网页共用的 `catalog.js`。CSV 文件采用 UTF-8 编码。在仓库根目录依次运行 `python3 tools/build.py` 和 `python3 tools/check.py`。LaTeX 表格和图像文件需单独维护。

本版新增 GPT-5.2 系统卡文献 [229]。旧版 [229]–[247] 顺延为 [230]–[248]。跨版本匹配记录时请使用引用键。独立维护的 `R` 系列不影响论文编号。

统计以论文中的一条编号文献为单位。每章包含其下属小节和表格中的引用，同一篇文献在一章内只计一次，跨章可重复计入。年份以参考文献表为准，图中将 2020 年及以前合并为一组。由于原始检索和筛选记录不完整，这些数字只描述本文的参考文献集合。

`Link source` 记录文献链接的来源，包括稿件中的标识符、旧版项目记录和 OpenAI 模型系统卡等一手资料。外部链接的目标可能发生变化。

对于 [107]、[108]、[151]、[172] 和 [191]，若原入口出现浏览器验证或打不开，展开网站中的文献记录即可使用备用预印本或作者版 PDF。备用版本只供阅读，原始引用与分数来源保持不变。

## 如何解读分数

| 文件 | 行数 | 分数数量 | 范围 |
| --- | ---: | ---: | --- |
| [论文表 5](performance.csv) · [LaTeX](performance.tex) | 19 | 60 | Geometry3K、GeoQA、PGPS9K 和 MathVista 的几何问题求解子集 |
| [扩展表](performance_extended.csv) · [LaTeX](performance_extended.tex) | 49 | 175 | 前四项及 MathVerse 多模态 testmini，后者还包括其他数学主题 |

表 5 的英文标题为 *Reported Accuracy (%) of Geometry Solvers Across Benchmarks*。两表各汇总 12 篇研究的结果。一行对应一种实验配置，两表部分重叠。扩展表中还保留了 G-LLaVA-7B。每个分数均为百分制准确率。CSV 中的空白分数和表中的短横线均表示未收录该项分数。

- `Method ref` 指向论文中标注的方法或模型文献。`Source ref`、`Source URL` 和 `Source table` 标明报告该行数据的文献、链接和原始表号。例如，GPT-5.2 的模型文献为 [229]，该行基线分数取自文献 [14] 的表 6。一篇研究也可能采用多种评测设置。
- `Scoring` 区分选择题、数值匹配、直接作答、模型判分及按任务分别判分等方式。Unspecified 表示评分信息不全。比较前请结合 `Notes` 和原文核对测试集划分、作答形式、评分规则和推理预算。
- `Matched extended row` 按来源和舍入后的分数标识扩展表中的对应行。`Protocol URL` 在有具体评测设置链接时提供跳转。例如 AutoGPS [28] 对应[原文表 7 中的 Refine@5](https://proceedings.iclr.cc/paper_files/paper/2026/file/cd476d01692c508ddf1cb43c6279a704-Paper-Conference.pdf#page=21)。综述将 GeoQA 列排在 PGPS9K 前，并按数据集匹配相应分数。
- 扩展表中，`*` 标记的 11 行未能确认是否重新测试。`†` 标记的 8 个分数无法由所给测试规模下的单次等权准确率直接舍入得到。CSV 标明了受影响的基准列。
- 两份 LaTeX 表格均依赖 `tabularray` 和 `xcolor`。[完整文献库](references.bib)提供表中使用的引用键。引用综述本身请使用 [citation.bib](../citation.bib)。

## 评测基准字段

[基准目录](benchmarks.csv)合并了表 4 的 23 条端到端评测记录和表 6 的 29 条诊断性评测记录。两表均含 GeoLaux。`ref` 是正文文献编号，`paperUrl` 指向论文，`url` 指向已收录的数据资源。数据链接为空表示可能需要申请访问，或尚未核实公开链接。下载前请核对 `accessLabel` 和 `notes`。Sample、Preview 和 Partial 分别提示样例、预览和部分数据。Data 表示已提供链接，未细分开放范围。表中规模沿用研究报告的统计范围，可访问的数据量可能更小。原始数据集由各自的提供方维护。例如，GeoLaux 在两表中指向同一组样例，CMMaTH 的链接提供部分数据，GeoVAD-Bench 的链接提供预览版。

| 字段 | 缩写与含义 |
| --- | --- |
| 表 4 · `lang`、`geometry` | EN、ZH、HI 分别为英语、汉语、印地语。P、S、A、U 分别为平面几何、立体几何、解析几何和未指定类型。 |
| 表 4 · `task`、`response` | G、M、Sci、TP 分别为几何、数学、科学和定理证明。MC、FR 分别为选择题和自由作答。 |
| 表 4 · `origin` | C、R、G 分别表示收集、复用和生成，可同时标注多种来源。 |
| 表 6 · `input` | T 为文本，D 为图形，C 为候选答案或先前回答，A 为辅助文本或图形，R 为参考答案、解答或评分细则，K 为视觉关键点。括号表示可选或用于对照的输入。 |
| 表 6 · `focus` | P 为几何感知与图形解析，D 为推导与辅助构造，C 为解答与证明检查。[诊断统计](coverage.csv)按实际标签组合计数，每条记录只计一次。 |

`size` 沿用原文的统计单位和数据划分。综合基准可能包含非几何任务。MathVerse 和 DynaMath 的规模包括题目变体。部分诊断性基准按图像、候选解答或样本对计数。

许可范围见[权利声明](../NOTICE.md)。使用具体实验结果时，请引用报告这些数据的原始研究。
