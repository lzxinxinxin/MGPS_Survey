# MGPS Survey 维护说明

[项目主页](https://lzxinxinxin.github.io/MGPS_Survey/) · [项目仓库](https://github.com/lzxinxinxin/MGPS_Survey) · [中文主页](https://lzxinxinxin.github.io/MGPS_Survey/zh.html) · [数据字典](data/README.zh-CN.md)

## 从 v1.0.0 直接更新到 v1.0.2

本版日期为 2026 年 12 月 22 日，包含未部署的中间版本 v1.0.1 的双语页面和说明。可直接更新原仓库，保留原网址和提交历史。

1. 同步 `main` 分支并在仓库外备份，尤其是 `data/recent.js`。如有其他未提交的本地修改，先保存并核对差异。
2. 解压网站更新包，进入可直接看到 `index.html` 的目录。将其中的内容复制到原仓库根目录并合并同名文件夹。保留原仓库的 `.git`，确认 `.nojekyll`、`.gitignore`、`.gitattributes` 均已复制。确保 `index.html`、`zh.html`、`config.js`、`assets/`、`data/` 和 `tools/` 同级。
3. 如果原有 `data/recent.js` 中存在新增论文，恢复备份文件并核对编号和条目。打开本地两版首页确认文献、PDF 与图表。若已安装 Python，还可运行 `python3 tools/check.py`。
4. 核对差异后提交并推送。若原站部署正常，可沿用原配置。采用分支部署时，Settings → Pages 中的发布来源应为 Deploy from a branch、`main`、`/(root)`。部署无须运行 Python 脚本。
5. 在 Actions 中确认本次 Pages 部署成功，再使用无痕窗口检查两版首页、GitHub 按钮、PDF 与资源下载。页脚应为 `v1.0.2`。

## 核对文献和结果

- 参考文献共 248 条。新增的 GPT-5.2 系统卡为 [229]，旧 [229]–[247] 顺延为 [230]–[248]。如外部文档保留旧版文献直达链接，请根据引用键更新相应的 `#ref-` 编号。
- 论文表 5 共 19 行、60 个分数。GPT-5.2 行应区分模型文献 [229] 与分数来源 [14]。扩展表应包含 G-LLaVA-7B，共 49 行、175 个分数。
- 2025 和 2026 年分别有 65 条和 87 条参考文献。第 5 章按章内去重统计为 72 条。

## 新增论文

1. 从 GitHub 同步最新文件，在仓库外备份 `data/recent.js`。用浏览器打开本地 `tools/recent.html`，核对已载入的记录。导入既有文件会替换当前列表。
2. 填写作者、题名、年份、来源、论文链接及研究方向，建议补充正式 BibTeX、DOI 或 arXiv 标识。点击“加入列表”。支持修改和移除已有条目。
3. 点击“下载 recent.js”，将下载的完整文件改回原名，覆盖 `data/recent.js`。打开本地首页查看 Recent advances。确认无误后仅提交更新后的 `data/recent.js`。
4. 新编号从 R001 开始，与原稿 1–248 分开，排除在原稿图表和统计之外。编辑器保留下一编号，避免删除条目后重复分配编号。普通新增无需再次发布投稿版标签。

## 更正投稿版资源

- 数据来源是 `data/references.json`、`data/sections.json`、`data/tables.json`。修改后在项目根目录运行下面的命令。脚本只使用 Python 3.9 或更高版本的标准库。

```sh
python3 tools/build.py
python3 tools/check.py
```

- Windows 用户可用 `py -3` 代替 `python3`。构建会刷新 CSV、BibTeX、网页数据和 REFERENCES.md，保留后增文献。检查脚本在临时目录中重建导出文件进行比对。
- 首页统计图按网页数据绘制。若统计数据变动，请在浏览器中下载年分布、诊断组合、章节和求解方法计数的 SVG，按原文件名更新 `assets/plots/`。正文表与扩展表的 LaTeX 文件需分别核对。
- 更换论文版本时请同步更新 PDF、四幅图、摘要、参考文献、文中引用映射和作者顺序。页码文件 `pdf-pages.js` 中的引用键取自编译后 PDF 的引用目标，PDF 重新分页时需同步修正两版网页的图片与表格页码和此文件。逐项核对 README、网页、CITATION.cff、citation.bib、统计数字、变更记录及校验脚本内的版本基准。不同版本需要新的标签。
- 个人材料、投稿系统截图、带批注的 PDF 及本地备份请保留在公开仓库以外。

## 版本与许可

如需固定版本，可在 GitHub Releases 中为通过核对的提交创建标签。本次资源版本为 `v1.0.2`。若该标签已在远端使用，保留旧标签，选用新的版本号并同步更新版本元数据。在 CHANGELOG.md 记录更正并保留原标签。代码许可范围见 [NOTICE.md](NOTICE.md)，论文、图表、校徽和数据均排除在 MIT 代码许可之外。
