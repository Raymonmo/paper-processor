const fs = require('fs');
const path = require('path');

function createScaffold(dir, createTemplates) {
  const pdfs = fs.readdirSync(dir).filter(f => f.endsWith('.pdf'));

  if (pdfs.length === 0) {
    console.log('No PDF files found in', dir);
    return;
  }

  console.log(`Found ${pdfs.length} PDF files\n`);

  for (const pdf of pdfs) {
    const name = path.basename(pdf, '.pdf');
    const subDir = path.join(dir, name);

    // Create subdirectory
    if (!fs.existsSync(subDir)) {
      fs.mkdirSync(subDir, { recursive: true });
      console.log(`  📁 Created: ${name}/`);
    } else {
      console.log(`  📁 Exists:  ${name}/`);
    }

    // Move PDF into subdirectory
    const srcPdf = path.join(dir, pdf);
    const dstPdf = path.join(subDir, pdf);
    if (fs.existsSync(srcPdf) && !fs.existsSync(dstPdf)) {
      fs.renameSync(srcPdf, dstPdf);
      console.log(`  📕 Moved:   ${pdf}`);
    }

    // Create template files
    if (createTemplates) {
      const guidePath = path.join(subDir, '导读.md');
      const transPath = path.join(subDir, '翻译.md');

      if (!fs.existsSync(guidePath)) {
        fs.writeFileSync(guidePath, generateGuideTemplate(name), 'utf8');
        console.log(`  📗 Created: ${name}/导读.md`);
      }

      if (!fs.existsSync(transPath)) {
        fs.writeFileSync(transPath, generateTransTemplate(name), 'utf8');
        console.log(`  📘 Created: ${name}/翻译.md`);
      }
    }
  }
}

function generateGuideTemplate(paperName) {
  return `# 论文导读：${paperName}

## 📋 论文基本信息

| 项目 | 内容 |
|------|------|
| **标题** | |
| **作者** | |
| **机构** | |
| **发表Venue** | |
| **年份** | |
| **项目网站** | |

---

## 🎯 一句话总结

**（用一句话概括论文的核心贡献）**

---

## 🔍 研究背景与动机

### 核心问题

1.
2.
3.

### 核心思想



---

## 💡 核心贡献

1.
2.
3.

---

## 📖 方法详解

###

---

## 📊 实验设置与主要结果

###

---

## 🔄 与相关工作的对比

| 方法 | 特点 | 局限 |
|------|------|------|
|  |  |  |

---

## ⚠️ 局限性与未来方向

### 局限性
1.

### 未来方向
-

---

## 💬 个人评价与启发

### 优点
1.

### 启发
1.

---

## 📚 关键术语表

| 英文术语 | 中文翻译 | 解释 |
|----------|----------|------|
|  |  |  |
`;
}

function generateTransTemplate(paperName) {
  return `# （中文标题）

# ${paperName}

**作者**：

**机构**：

**arXiv**:

---

## 摘要

（完整翻译摘要）

---

## 1 引言

（完整翻译引言）

---

## 2

（继续翻译各章节...）

---

## 参考文献

（翻译参考文献列表）

---

*注：本翻译涵盖了论文的完整内容。*
`;
}

module.exports = { createScaffold };
