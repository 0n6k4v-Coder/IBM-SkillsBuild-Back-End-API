const fs = require('fs');
const path = require('path');

const outputPath = process.argv[2] || path.join(__dirname, 'output.txt');
const writable = fs.createWriteStream(outputPath);
const chunks = ['First line\n', 'Second line\n', 'Third line\n'];
let index = 0;

writable.on('error', error => console.error('Write stream error:', error.message));
writable.on('finish', () => console.log('Finished writing file.'));

function writeNextChunk() {
  while (index < chunks.length) {
    const canContinue = writable.write(chunks[index++]);
    if (!canContinue) {
      writable.once('drain', writeNextChunk);
      return;
    }
  }
  writable.end();
}

writeNextChunk();
