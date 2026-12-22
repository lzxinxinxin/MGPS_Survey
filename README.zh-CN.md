# 多模态几何问题求解中的条件保真度与推导有效性综述

[English](README.md) | **简体中文**　·　[中文主页](https://lzxinxinxin.github.io/MGPS_Survey/zh.html) · [论文 PDF](assets/manuscript.pdf) · [检索文献](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#papers) · [比较求解方法](#求解性能) · [代码与数据](#代码与数据) · [引用](#引用)

刘志鑫 · 刘国鹏 · 李松泽 · 王秋锋 · 王培杰 · [苏统华](https://homepage.hit.edu.cn/tonghuasu)（通讯作者） · 刘成林

**证明通过了验证，求解器仍有可能解错题吗？** 如果求解器把长度标注对应到了错误的线段，后续推导即使步步成立，所解的问题也已改变。反过来，缺乏依据的推理也可能碰巧给出正确答案。本文从读图到评估，沿两条主线追踪这些错误。

- **条件保真度**关注求解器采用的前提是否忠实反映了题干和图形给出的条件。
- **推导有效性**关注每一步能否依据适用的规则，从已知条件和已有结论推出。

[![图 2　条件提取、推理验证、模型适配与评估之间的关系](assets/figure-2.webp)](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#overview)

[图 1　研究动机](assets/figure-1.webp) · [图 3　求解流程](assets/figure-3.webp) · [图 4　代表性方法时间线](assets/figure-4.webp)

## 文献检索

[文献库](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#papers)保留了[论文中全部 248 条参考文献及其原始编号](REFERENCES.md)。可按编号、标题、作者、方法、基准、DOI 或 arXiv 编号检索，按章节、年份、发表来源或可用资源筛选，并将筛选结果导出为 CSV 或 BibTeX。展开文献记录可跳转到 PDF 中该条参考文献所在的页面。网页还提供全部四张图和[六张表](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#resources)的论文页码链接。

| 章节 | 章内去重文献数 | 核心问题 |
| --- | ---: | --- |
| §2 条件提取与表示 | 29 | 如何将题干与图形中的信息准确对应，保留原题条件？ |
| §3 几何推理与验证 | 154 | 哪个组件提出推理步骤？求解器实际验证了什么？ |
| §4 模型适配 | 59 | 解题准确率的提高是否伴随着读图能力的改善？ |
| §5 评估与错误归因 | 72 | 需要哪些证据才能区分条件误读与推导错误？ |

248 条文献中，152 条的年份为 2025 或 2026 年。同一篇文献可被多个章节引用。由于原始检索与筛选记录不完整，以下统计仅描述本文引用的文献，其中也包括背景研究和通用模型。

[![文献按引用章节和发表年份的分布](assets/plots/mgps-topics-count.svg)](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#trends)

[年度分布](assets/plots/mgps-years.svg) · [求解范式](assets/plots/mgps-solvers-count.svg) · [逐年统计](data/statistics.csv) · [文献信息](data/references.csv)

## 求解性能

| 对照表 | 行数 | 分数数量 | 评测基准 | 文件 |
| --- | ---: | ---: | --- | --- |
| [论文表 5](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#performance) | 19 | 60 | Geometry3K、GeoQA、PGPS9K、MathVista-GPS | [CSV](data/performance.csv) · [LaTeX](data/performance.tex) |
| [网页扩展表](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#extended) | 49 | 175 | 前四项及 MathVerse 多模态 testmini | [CSV](data/performance_extended.csv) · [LaTeX](data/performance_extended.tex) |

表 5（*Reported Accuracy (%) of Geometry Solvers Across Benchmarks*）比较了 7 个通用多模态模型、5 个经过专项适配的模型和 7 个神经符号求解器。正文表与扩展表各引用 12 篇研究，两表存在重叠。扩展表保留了 G-LLaVA-7B 等更多模型配置。

**为什么同一行有两个编号？** GPT-5.2 名称旁的 [文献 [229]](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#ref-229) 指向 OpenAI 的模型系统卡。**来源**列的 [文献 [14]](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#ref-14) 指向报告该行三个分数的研究，结果见其表 6。点击分数可查看来源与实验设置。

**如何解读对照结果？** 在文献 [14] 中，GPT-5.2 在 Geometry3K 和 PGPS9K 上的准确率高于 Qwen3-VL-32B，在 GeoQA 上则较低。各基准的题目内容、作答形式也有差异，仅凭排序变化无法将差距归因于语言。在 [GeoGen 研究 [179]](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#ref-179) 的同一选择题设置下，GeoGen-SFT-7B 和 InternVL2.5-8B 在 GeoQA 上的准确率分别为 78.0% 和 58.1%。要区分读图和推导对这一差距的影响，还需要[诊断性评测](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#diagnostic)。

比较前应核对测试集划分、评分规则和推理预算。[数据说明](data/README.zh-CN.md)解释了评分类型及 `*`、`†` 标记。

## 评测基准

[表 4](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#benchmarks)收录 23 条端到端评测记录，[表 6](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#diagnostic)收录 29 条诊断性评测记录。两表均含 GeoLaux。下载前请留意样例（Sample）、部分数据（Partial）和预览（Preview）标记。下图按感知（P）、推导（D）和检查（C）的实际组合统计，每条诊断性评测记录只计一次。

[![诊断性评测基准的能力覆盖情况](assets/plots/mgps-diagnostic-coverage.svg)](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#trends)

[基准目录](data/benchmarks.csv) · [诊断性评测统计](data/coverage.csv)

## 代码与数据

**v1.0.2 · 2026 年 12 月 22 日** · [资源下载](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#resources) · [数据文件](data/) · [数据说明](data/README.zh-CN.md)

解压仓库后，直接打开 `zh.html` 或 `index.html` 即可在本地浏览。若要重新生成文献目录、参考文献、CSV 文件与统计结果，请使用 Python 3.9 或更高版本，在仓库根目录执行以下命令。两个脚本均只依赖标准库。

```sh
python3 tools/build.py
python3 tools/check.py
```

[检查脚本](tools/check.py)会重新构建并比对生成的文件，核对论文 PDF 和本地链接。论文、图片和 LaTeX 表格单独维护。脚本用于整理文献中报告的结果，不会重新运行求解器。

## 更新与纠错

[后续新增文献](https://lzxinxinxin.github.io/MGPS_Survey/zh.html#recent)采用 `R001` 等独立编号，保持论文原有编号、图表与统计结果不变。在本地打开 `tools/recent.html`，编辑列表并下载 `recent.js`，再替换 `data/recent.js`。两个 Python 脚本均保留该文件。

[提交纠错或推荐文献](https://github.com/lzxinxinxin/MGPS_Survey/issues)时，请提供论文链接。涉及分数时，请一并注明原始表号、测试集划分和评分规则。另见[更新记录](CHANGELOG.md)及[维护指南](DEPLOY_ZH.md)。

## 引用

[综述 BibTeX](citation.bib) · [完整参考文献](data/references.bib) · [联系苏统华老师](mailto:thsu@hit.edu.cn)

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

## 许可范围

[MIT 许可](LICENSE)仅适用于自有网页代码与 Python 脚本。论文、插图、校徽、参考文献、基准与性能数据以及第三方材料均不在授权范围内。详见[权利声明](NOTICE.md)。
