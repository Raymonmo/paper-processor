# paper-processor

CLI tool for processing academic papers: extract text from PDFs, create reading guide and translation templates for use with Claude Code.

## 安装

```bash
# 全局安装（推荐）
npm install -g paper-processor

# 或者使用 npx
npx paper-proc --help
```

## 使用方法

### 1. 处理论文（完整流程）

```bash
# 进入包含 PDF 的目录
cd ~/papers

# 一键处理：提取文本 + 创建目录 + 创建模板
paper-proc process .
```

这会：
- 为每个 PDF 创建同名子目录
- 提取 PDF 文本为 `.txt` 文件
- 创建 `导读.md` 和 `翻译.md` 模板

### 2. 单独使用各功能

```bash
# 仅提取 PDF 文本
paper-proc extract paper1.pdf paper2.pdf
paper-proc extract .                    # 处理当前目录所有 PDF

# 仅创建目录结构
paper-proc init .                       # 创建子目录并移动 PDF
paper-proc init . -t                    # 同时创建模板文件

# 查看处理状态
paper-proc list .                       # 显示所有论文的处理状态
```

### 3. 配合 Claude Code 使用

处理完成后，打开 Claude Code：

```bash
cd ~/papers
claude
```

然后对 Claude 说：

```
请读取 papers 目录下所有 .txt 文件，为每篇论文生成完整的中文导读和翻译
```

Claude Code 会：
1. 读取每个 `.txt` 文件（提取的论文文本）
2. 生成详细的中文**导读**（背景、贡献、方法、实验、术语表等）
3. 生成完整的中文**翻译**（逐段翻译全文）

## 命令参考

| 命令 | 说明 |
|------|------|
| `paper-proc process [dir]` | 完整流程：提取 + 建目录 + 建模板 |
| `paper-proc extract [paths...]` | 从 PDF 提取文本 |
| `paper-proc init [dir] [-t]` | 创建目录结构（-t 同时创建模板） |
| `paper-proc list [dir]` | 显示论文处理状态 |
| `paper-proc --help` | 显示帮助 |
| `paper-proc --version` | 显示版本 |

## 输出结构

处理后，每篇论文的目录结构如下：

```
papers/
├── Paper Name/
│   ├── Paper Name.pdf    # 原始论文
│   ├── Paper Name.txt    # 提取的文本（中间产物）
│   ├── 导读.md            # 中文详细导读
│   └── 翻译.md            # 中文完整翻译
```

## 导读模板包含

- 📋 论文基本信息（标题、作者、机构、年份）
- 🎯 一句话总结
- 🔍 研究背景与动机
- 💡 核心贡献
- 📖 方法详解
- 📊 实验设置与主要结果
- 🔄 与相关工作的对比
- ⚠️ 局限性与未来方向
- 💬 个人评价与启发
- 📚 关键术语表（英文-中文对照）

## 依赖

- Node.js >= 16
- pdfjs-dist（自动安装）

## License

MIT
