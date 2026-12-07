const crypto = require('crypto');

function generatePassword(options = {}) {
  const {
    length = 16,
    numbers = true,
    symbols = true,
    lowercase = true,
    uppercase = true,
  } = options;

  const sets = [];
  if (lowercase) sets.push('abcdefghijklmnopqrstuvwxyz');
  if (uppercase) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if (numbers) sets.push('0123456789');
  if (symbols) sets.push('!@#$%^&*()-_=+[]{};:,.<>?/');

  if (sets.length === 0) throw new Error('At least one character set must be enabled');

  const all = sets.join('');
  let password = '';
  for (let i = 0; i < length; i++) {
    const idx = crypto.randomInt(0, all.length);
    password += all[idx];
  }
  return password;
}

module.exports = { generatePassword };
