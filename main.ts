import { readFileSync, writeFileSync, readdirSync } from 'fs';

const file = readdirSync('/input')[0];
const text = readFileSync('/input/' + file, 'utf8');
const lines = text.split('\n');

const swapped = lines.map(line => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    [characters[index], characters[index + 1]] =
      [characters[index + 1], characters[index]];
  }
  return characters.join('');
});

writeFileSync('/output/' + file.replace('.in', '.out'), swapped.join('\n'));
