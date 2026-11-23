const fs = require('fs');
const path = require('path');

const inputPath = process.argv[2] || path.join(__dirname, 'input.txt');
const readable = fs.createReadStream(inputPath, { encoding: 'utf8' });

readable.on('data', chunk => console.log('Received chunk:', chunk));
readable.on('end', () => console.log('Finished reading file.'));
readable.on('error', error => console.error('Read stream error:', error.message));
