#!/usr/bin/env node
/**
 * upper - Convert text to upper/lower case
 * Usage: upper <text> or upper -l <text>
 */

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h') || args.length === 0) {
  console.log(`upper 🦞 - Case converter

Usage: upper <text>
       upper -l <text>
       upper -t <text>

Options:
  -u  Uppercase (default)
  -l  Lowercase
  -t  Title Case
`);
  process.exit(0);
}

let text = args.slice(args[0].startsWith('-') ? 1 : 0).join(' ');
if (!text) { console.log('Provide text'); process.exit(1); }

if (args.includes('-l')) console.log(text.toLowerCase());
else if (args.includes('-t')) console.log(text.replace(/\b\w/g, c => c.toUpperCase()));
else console.log(text.toUpperCase());
