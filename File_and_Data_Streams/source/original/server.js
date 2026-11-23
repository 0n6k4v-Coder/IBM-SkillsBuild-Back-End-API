// Step 1: Import the HTTP module
const http = require('http');

// Step 2: Create the server
const server = http.createServer(function(req, res) {

  // Step 3: Handle the incoming request
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\n');
});

// Step 4: Start the server
const PORT = 3000;
server.listen(PORT, function() {
  console.log('Server is listening on port ' + PORT);
});