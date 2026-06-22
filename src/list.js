const fs = require('fs');
const path = require('path');

function listPapers(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  // Find PDF files (in root or in subdirectories)
  const rootPdfs = entries.filter(e => e.isFile() && e.name.endsWith('.pdf'));
  const subDirs = entries.filter(e => e.isDirectory() && !e.name.startsWith('.'));

  const papers = [];

  // PDFs in root (not yet processed)
  for (const pdf of rootPdfs) {
    const name = path.basename(pdf.name, '.pdf');
    papers.push({
      name,
      pdf: true,
      guide: false,
      trans: false,
      txt: fs.existsSync(path.join(dir, name + '.txt')),
      status: '⬜⬜⬜'
    });
  }

  // PDFs in subdirectories (processed)
  for (const d of subDirs) {
    const subDir = path.join(dir, d.name);
    const files = fs.readdirSync(subDir);
    const hasPdf = files.some(f => f.endsWith('.pdf'));
    const hasGuide = files.includes('导读.md');
    const hasTrans = files.includes('翻译.md');
    const hasTxt = fs.existsSync(path.join(dir, d.name + '.txt')) ||
                   files.some(f => f.endsWith('.txt'));

    if (hasPdf || hasGuide || hasTrans) {
      let status = '';
      status += hasPdf ? '📕' : '⬜';
      status += hasGuide ? '📗' : '⬜';
      status += hasTrans ? '📘' : '⬜';

      papers.push({
        name: d.name,
        pdf: hasPdf,
        guide: hasGuide,
        trans: hasTrans,
        txt: hasTxt,
        status
      });
    }
  }

  if (papers.length === 0) {
    console.log('No papers found in', dir);
    return;
  }

  console.log(`\nFound ${papers.length} papers in ${dir}\n`);
  console.log('Status: 📕=PDF  📗=导读  📘=翻译\n');

  const maxName = Math.max(...papers.map(p => p.name.length), 10);

  console.log('  ' + 'Status'.padEnd(8) + ' ' + 'Paper'.padEnd(maxName) + ' ');
  console.log('  ' + '------'.padEnd(8) + ' ' + '-'.repeat(maxName));

  for (const p of papers) {
    console.log('  ' + p.status.padEnd(8) + ' ' + p.name);
  }

  const complete = papers.filter(p => p.pdf && p.guide && p.trans).length;
  const incomplete = papers.length - complete;

  console.log('\n  Summary:');
  console.log(`    Complete (📕📗📘): ${complete}`);
  console.log(`    Incomplete:        ${incomplete}`);
}

module.exports = { listPapers };
