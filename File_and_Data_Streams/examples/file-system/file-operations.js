const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'sample-data');
const filePath = path.join(directoryPath, 'notes.txt');

fs.mkdir(directoryPath, { recursive: true }, error => {
  if (error) return console.error('Error creating directory:', error.message);
  console.log('Directory ready.');
  fs.writeFile(filePath, 'File system example\n', writeError => {
    if (writeError) return console.error('Error writing file:', writeError.message);
    fs.readFile(filePath, 'utf8', (readError, content) => {
      if (readError) return console.error('Error reading file:', readError.message);
      console.log(content);
    });
  });
});
