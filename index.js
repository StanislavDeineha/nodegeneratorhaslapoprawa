#!/usr/bin/env node
const { generatePassword } = require('./generator');

function parseArgs(argv) {
  const opts = {
    length: 16,
    numbers: true,
    symbols: true,
    lowercase: true,
    uppercase: true,
  };

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-l' || a === '--length') {
      const v = argv[i + 1];
      if (!v || isNaN(+v)) {
        console.error('Wrong parameter for ' + a);
        process.exit(1);
      }
      opts.length = Math.max(1, parseInt(v, 10));
      i++;
    } else if (a === '--no-symbols') {
      opts.symbols = false;
    } else if (a === '--no-numbers') {
      opts.numbers = false;
    } else if (a === '--no-upper') {
      opts.uppercase = false;
    } else if (a === '--no-lower') {
      opts.lowercase = false;
    } else if (a === '-h' || a === '--help') {
      printHelp();
      process.exit(0);
    } else {
      console.error('Unknown option: ' + a);
      printHelp();
      process.exit(1);
    }
  }

  return opts;
}

try {
  const opts = parseArgs(process.argv);
  const pwd = generatePassword(opts);
  console.log(pwd);
} catch (err) {
  console.error('Error: ' + err.message);
  process.exit(1);
}
