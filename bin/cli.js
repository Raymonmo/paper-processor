#!/usr/bin/env node

const { Command } = require('commander');
const { extractPdf } = require('../src/extract');
const { createScaffold } = require('../src/scaffold');
const { listPapers } = require('../src/list');
const path = require('path');

const program = new Command();

program
  .name('paper-proc')
  .description('CLI tool for processing academic papers')
  .version('1.0.0');

// Extract text from PDF
program
  .command('extract')
  .description('Extract text from PDF files')
  .argument('[paths...]', 'PDF file paths (or directory to process all PDFs)')
  .option('-o, --output <dir>', 'Output directory for text files', '.')
  .action(async (paths, options) => {
    if (paths.length === 0) {
      paths = ['.'];
    }
    for (const p of paths) {
      const fs = require('fs');
      const stat = fs.statSync(p);
      if (stat.isDirectory()) {
        // Process all PDFs in directory
        const files = fs.readdirSync(p).filter(f => f.endsWith('.pdf'));
        for (const f of files) {
          const pdfPath = path.join(p, f);
          const outPath = path.join(options.output, f.replace('.pdf', '.txt'));
          await extractPdf(pdfPath, outPath);
        }
      } else {
        const outPath = path.join(options.output, path.basename(p, '.pdf') + '.txt');
        await extractPdf(p, outPath);
      }
    }
  });

// Create scaffold directories and templates
program
  .command('init')
  .description('Create subdirectories and template files for papers')
  .argument('[dir]', 'Directory containing PDF files', '.')
  .option('-t, --templates', 'Also create template 导读.md and 翻译.md files')
  .action((dir, options) => {
    createScaffold(dir, options.templates);
  });

// List papers and their status
program
  .command('list')
  .description('List papers and their processing status')
  .argument('[dir]', 'Directory containing papers', '.')
  .action((dir) => {
    listPapers(dir);
  });

// Full pipeline: extract + init with templates
program
  .command('process')
  .description('Full pipeline: extract text, create directories and templates')
  .argument('[dir]', 'Directory containing PDF files', '.')
  .action(async (dir) => {
    const fs = require('fs');
    const pdfs = fs.readdirSync(dir).filter(f => f.endsWith('.pdf'));

    console.log(`Found ${pdfs.length} PDF files\n`);

    // Step 1: Create directories
    console.log('=== Step 1: Creating directories ===');
    createScaffold(dir, false);

    // Step 2: Extract text
    console.log('\n=== Step 2: Extracting text ===');
    for (const f of pdfs) {
      const pdfPath = path.join(dir, f);
      const name = path.basename(f, '.pdf');
      const txtPath = path.join(dir, name + '.txt');
      await extractPdf(pdfPath, txtPath);
    }

    // Step 3: Create templates
    console.log('\n=== Step 3: Creating templates ===');
    createScaffold(dir, true);

    console.log('\n=== Done! ===');
    console.log('Next steps:');
    console.log('1. Use Claude Code to read each .txt file');
    console.log('2. Ask Claude to fill in the 导读.md and 翻译.md templates');
    console.log('3. Move the PDF into its subdirectory when done');
  });

program.parse();
