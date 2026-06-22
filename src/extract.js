const fs = require('fs');
const path = require('path');

async function extractPdf(pdfPath, outputPath) {
  try {
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const doc = await pdfjsLib.getDocument({ data }).promise;

    let fullText = '';
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(' ');
      fullText += `\n\n--- Page ${i} ---\n\n${pageText}`;
    }

    fs.writeFileSync(outputPath, fullText.trim(), 'utf8');
    const size = (Buffer.byteLength(fullText, 'utf8') / 1024).toFixed(1);
    console.log(`  ✅ ${path.basename(pdfPath)} → ${path.basename(outputPath)} (${doc.numPages} pages, ${size} KB)`);
    return true;
  } catch (err) {
    console.error(`  ❌ ${path.basename(pdfPath)}: ${err.message}`);
    return false;
  }
}

module.exports = { extractPdf };
