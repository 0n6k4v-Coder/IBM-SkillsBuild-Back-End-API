# **Lesson 02: File operations using the FS module in Node.js**

## **What You’ll Learn**

- The FS module and its main file operations
- How to manage files and directories
- How to read and write files using synchronous and asynchronous methods
- How to use file operations in an event-driven application

---

## **2.1 Introduction to the FS module**

The **FS module** is a core module in Node.js that lets you work with the file system.

### **Key points:**
- Provides an interface to interact with files and directories on your operating system
- Allows you to perform file operations using JavaScript
- Common uses include:
  - Creating and storing log files
  - Reading data from configuration files
  - Managing files and directories according to your application’s needs

### **Creating a directory (fs.mkdir)**

The fs.mkdir() method is used to create a new directory at a specified path.

| Item | Details |
| --- | --- |
| Method | fs.mkdir |
| Syntax | fs.mkdir(path[, options], callback) |
| Arguments | path: Path of the directory you want to create (relative or absolute) options (optional): Object that can include recursive: true to create nested directories callback: Function that runs after the operation. Receives one parameter (err). If successful, err is null. |
| Example | js<br>// Import the FS module<br>const fs = require('fs'); <br><br>// Specify the path for the directory<br>const directoryPath = './myDirectory'; <br><br>// Create the directory<br>fs.mkdir(directoryPath, function(err) { <br> if (err) { <br> console.error('Error creating directory:', err); <br> } else { <br> console.log('Directory created successfully.'); <br> }<br>});<br> |
| Description | Creates a directory named myDirectory in the current working directory. Logs a success message or an error message depending on the result. |

### **Checking file and directory existence (fs.existsSync)**

The `fs.existsSync()` method is a **synchronous** method that checks whether a file or directory exists at a given path.

**Key points:**
- Returns `true` if the file/directory exists, `false` if it does not
- Blocks the code until the check is complete (because it is synchronous)

| Item | Details |
|------|---------|
| **Method** | `fs.existsSync` |
| **Syntax** | `fs.existsSync(path)` |
| **Arguments** | **path**: The path of the file or directory you want to check |
| **Example** | ```js<br>// Import the FS module<br>const fs = require('fs'); <br><br>// Specify the path of the file<br>const filePath = './myFile.txt'; <br><br>// Check if the file exists<br>if (fs.existsSync(filePath)) {<br>  console.log('File "' + filePath + '" exists.');<br>} else {<br>  console.log('File "' + filePath + '" does not exist.'); <br>}<br>``` |
| **Description** | Checks whether the file `./myFile.txt` exists. Logs a message based on the Boolean value returned by the method. |

### **Deleting a directory (`fs.rmdir`)**

The `fs.rmdir()` method deletes a directory at a specified path.

**Important notes:**
- The deletion is **permanent** — the directory cannot be recovered
- The directory **must be empty** before it can be deleted
- You must delete all files and subdirectories inside it first

| Item | Details |
| --- | --- |
| Method | fs.rmdir |
| Syntax | fs.rmdir(path[, options], callback) |
| Arguments | path: The path of the directory you want to delete options (optional): Object that can include recursive: true to delete directories and their contents recursively. If false, only empty directories are deleted callback: Function that runs after the operation. Receives one parameter (err). If successful, err is null. |
| Example | js<br>const fs = require('fs'); <br><br>const directoryPath = './myDirectory'; <br><br>fs.rmdir(directoryPath, function(err) {<br> if (err) { <br> console.error('Error removing directory: ' + err.message); <br> } else { <br> console.log('Directory "' + directoryPath + '" removed successfully'); <br> }<br>});<br> |
| Description | Deletes the directory at ./myDirectory. Logs a success or error message based on the result. |

**Deleting a file (`fs.unlink`)**

The `fs.unlink()` method deletes a file at a specified path.  
This is a **permanent** operation — the file cannot be recovered after deletion.

| Item | Details |
|------|---------|
| **Method** | `fs.unlink` |
| **Syntax** | `fs.unlink(path, callback)` |
| **Arguments** | **path**: The path of the file you want to delete<br>**callback**: Function that runs after the operation. Receives one parameter (`err`). If successful, `err` is `null`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './myFile.txt'; <br><br>fs.unlink(filePath, function(err) {<br>  if (err) { <br>    console.error('Error deleting file: ' + err.message); <br>  } else { <br>    console.log('File "' + filePath + '" deleted successfully'); <br>  }  <br>});<br>``` |
| **Description** | Deletes the file at `./myFile.txt`. Logs a success or error message based on the result. |

### **Renaming a file or directory (`fs.rename`)**

The `fs.rename()` method renames a file or directory.  
It can also be used to **move** a file from one path to another.

| Item | Details |
|------|---------|
| **Method** | `fs.rename` |
| **Syntax** | `fs.rename(oldpath, newpath, callback)` |
| **Arguments** | **oldpath**: The current path of the file or directory<br>**newpath**: The new path for the file or directory<br>**callback**: Function that runs after the operation. Receives one parameter (`err`). If successful, `err` is `null`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const oldFilePath = './myFile.txt'; <br>const newFilePath = './newFile.txt'; <br><br>fs.rename(oldFilePath, newFilePath, function(err) {<br>  if (err) { <br>    console.error('Error renaming the file: ' + err.message); <br>  } else { <br>    console.log('File has been renamed successfully.'); <br>  }<br>}); <br>``` |
| **Description** | Renames `./myFile.txt` to `./newFile.txt`. Logs a success or error message based on the result. |

### **Creating a new file (`fs.writeFile`)**

The `fs.writeFile()` method creates a new file and writes data to it **asynchronously**.  
Because it is asynchronous, other tasks can continue while the file is being written.

| Item | Details |
|------|---------|
| **Method** | `fs.writeFile` |
| **Syntax** | `fs.writeFile(path, content[, options], callback)` |
| **Arguments** | **path**: The path where the file will be created<br>**content**: The data to write to the file<br>**options** *(optional)*: Object that can include `encoding` (default is `utf8`)<br>**callback**: Function that runs after the operation. Receives one parameter (`err`). If successful, `err` is `null`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './logFile.txt'; <br>const fileContent = 'Log file creation'; <br><br>fs.writeFile(filePath, fileContent, function(err) {<br>  if (err) { <br>    console.error('Error writing to file: ' + err.message); <br>  } else { <br>    console.log('File written successfully.'); <br>  }<br>}); <br>``` |
| **Description** | Creates a new file at `./logFile.txt` and writes data to it. Logs a success or error message based on the result. |

### **Opening a file (`fs.open`)**

The `fs.open()` method opens a file asynchronously and returns a **file descriptor**.  
This file descriptor can be used for other operations such as reading or writing.

| Item | Details |
|------|---------|
| **Method** | `fs.open` |
| **Syntax** | `fs.open(path, flag, callback)` |
| **Arguments** | **path**: The path of the file you want to open<br>**flag**: A string that sets the file access mode (`'r'` for reading, `'w'` for writing)<br>**callback**: Function that runs after the operation. Receives two parameters: `err` and `fd` (file descriptor). If successful, `err` is `null`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './myFile.txt'; <br><br>fs.open(filePath, 'r', function(err, fd) {<br>  if (err) {<br>    console.error('Error opening file: ' + err.message); <br>  } else { <br>    console.log('File opened successfully. File descriptor: ' + fd); <br>  }<br>});<br>``` |
| **Description** | Opens the file at `./myFile.txt` in read mode. Logs the file descriptor on success or an error message on failure. |

---

## **2.2 Reading and writing files using the FS module**

Node.js provides both synchronous and asynchronous methods for reading and writing files, enabling efficient file manipulation in the asynchronous and synchronous modes.

### **Synchronous file operations**

**Reading a file (`fs.readFileSync`)**

The `fs.readFileSync()` method is a **synchronous** method used to read a file.  
It blocks the code until the reading is complete. This is useful for reading configuration files before the application starts, but it can cause performance issues with large files.

| Item | Details |
|------|---------|
| **Method** | `fs.readFileSync` |
| **Syntax** | `fs.readFileSync(path[, options])` |
| **Arguments** | **path**: The path of the file you want to read<br>**options** *(optional)*: Object that can include `encoding` (default is `utf8`) |
| **Example** | ```js<br>const fs = require('fs');<br><br>const filePath = './myFile.txt'; <br><br>try {<br>  const fileContent = fs.readFileSync(filePath, 'utf8');<br>  console.log('File content:', fileContent); <br>} catch (error) {<br>  console.error('Error reading the file: ' + error.message); <br>}<br>``` |
| **Description** | Reads the file at `./myFile.txt` and logs its content or an error message. |

**Writing a file (`fs.writeFileSync`)**

The `fs.writeFileSync()` method is a **synchronous** method used to write data to a file.  
It blocks the code until the writing is complete. Useful when you need the file to be written before continuing, but should be used carefully in performance-sensitive situations.

| Item | Details |
|------|---------|
| **Method** | `fs.writeFileSync` |
| **Syntax** | `fs.writeFileSync(path, content[, options])` |
| **Arguments** | **path**: The path of the file where you want to write data<br>**content**: The data to write to the file<br>**options** *(optional)*: Object that can include `encoding` (default is `utf8`) |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './myFile.txt'; <br>const dataToWrite = 'Content written to the file.'; <br><br>try {<br>  fs.writeFileSync(filePath, dataToWrite, 'utf8');<br>  console.log('File has been written successfully.'); <br>} catch (error) { <br>  console.error('Error writing to the file: ' + error.message); <br>}<br>``` |
| **Description** | Writes data to the file at `./myFile.txt`. Logs a success or error message based on the result. |

**Asynchronous file operations**

**Reading a file (`fs.readFile`)**

The `fs.readFile()` method is an **asynchronous** method used to read a file.  
It does **not** block the code — other instructions continue while the file is being read.

| Item | Details |
|------|---------|
| **Method** | `fs.readFile` |
| **Syntax** | `fs.readFile(path[, options], callback)` |
| **Arguments** | **path**: The path of the file you want to read<br>**options** *(optional)*: Object that can include `encoding` (default is `null`, which returns a Buffer)<br>**callback**: Function that runs after the operation. Receives two parameters: `err` and `data`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './myFile.txt'; <br><br>fs.readFile(filePath, 'utf8', function(err, data) {<br>  if (err) { <br>    console.error('Error reading the file: ' + err.message); <br>  } else { <br>    console.log('File content:', data); <br>  }<br>});<br>``` |
| **Description** | Reads the file at `./myFile.txt` asynchronously and logs the content or an error message. |

**Writing a file (`fs.writeFile`)**

The `fs.writeFile()` method is an **asynchronous** method used to write data to a file.  
It does **not** block the code — other tasks can continue while the file is being written.

| Item | Details |
|------|---------|
| **Method** | `fs.writeFile` |
| **Syntax** | `fs.writeFile(path, content[, options], callback)` |
| **Arguments** | **path**: The path of the file where you want to write<br>**content**: The data to write to the file<br>**options** *(optional)*: Object that can include `encoding` (default depends on the content type)<br>**callback**: Function that runs after the operation. Receives one parameter (`err`). If successful, `err` is `null`. |
| **Example** | ```js<br>const fs = require('fs'); <br><br>const filePath = './myFile.txt'; <br>const dataToWrite = 'Write data to a file asynchronously.'; <br><br>fs.writeFile(filePath, dataToWrite, 'utf8', function(err) {<br>  if (err) { <br>    console.error('Error writing to the file: ' + err.message); <br>  } else { <br>    console.log('File has been written successfully.'); <br>  }<br>});<br>``` |
| **Description** | Writes data to the file at `./myFile.txt` asynchronously. Logs a success or error message based on the result. |

---

## **2.2 Integrating file operations into an event-driven application**

Node.js uses **event-driven programming** to handle actions when they happen.

- **Event** - Something that happens, such as clicking a button or creating a file.
- **Event handler** - A function that runs when an event occurs.
- **EventEmitter** - A class from the `events` module used to create, emit, and listen for custom events.

The `fs` module can work with `EventEmitter` to handle file operations.

### **1. Import Modules and Create an EventEmitter**

Import the `fs` and `events` modules, then create an `EventEmitter` instance.

```javascript
const fs = require('fs');
const EventEmitter = require('events');

const taskEmitter = new EventEmitter();
```

### **2. Define an Event and Add a Listener**

Use `.on()` to listen for an event and define what happens when it occurs.

```javascript
taskEmitter.on('readFile', function(filePath) {
    // Handle file reading
});
```

### **3. Emit the Event and Read the File**

Use `.emit()` to trigger an event. When `readFile` is triggered, the application reads the file asynchronously.

- If successful, emit `fileRead`.
- If an error occurs, emit `fileError`.

```javascript
taskEmitter.on('readFile', function(filePath) {
    fs.readFile(filePath, 'utf8', function(err, data) {
        if (err) {
            taskEmitter.emit('fileError', err);
        } else {
            taskEmitter.emit('fileRead', data);
        }
    });
});

taskEmitter.on('fileRead', function(data) {
    console.log('File Contents: ' + data);
});

taskEmitter.on('fileError', function(err) {
    console.log('Error reading file: ' + err.message);
});

// Trigger the event
taskEmitter.emit('readFile', 'eventapp.txt');
```

### **Summary**

This example shows how `fs` and `EventEmitter` work together:

1. Listen for the `readFile` event.
2. Trigger the event using `.emit()`.
3. Read the file using `fs.readFile()`.
4. Emit `fileRead` if successful or `fileError` if it fails.
5. Run the corresponding event handler.

You can use the same approach for other file operations in Node.js.

---

## **2.3 Handling data streams in Node.js**

Node.js **data streams** help process data in small chunks instead of loading everything at once. This makes data processing faster and more efficient.

### **You’ll learn:**
- What data streams are and how they work in Node.js.
- The difference between file handling and stream handling.
- Readable and writable streams.
- Events used to track stream status.

### **2.3.1. Handling Files vs. Data Streams in Node.js**

Node.js provides two ways to handle data: **file handling** and **data streams**.

**1. File Handling (FS Module)**

- Uses the built-in `fs` module to create, read, update, and delete files.
- Useful for storing and managing data.
- **Example:** Creating, editing, or deleting blog posts.

**2. Data Streams**

- Processes data in small chunks instead of loading everything into memory at once.
- Useful for handling large files and real-time data.
- **Example:** Uploading large photos, listening to music, or streaming videos.

Understanding both methods helps you choose the right way to handle data in Node.js.

#### **What is a File?**

A file is a collection of data stored on a physical or virtual disk.

In Node.js, files can be:

- Created
- Opened
- Read
- Updated
- Closed

**Example:** A text file that stores user information or application data.

#### **What is a Data Stream?**

A data stream is a way to process data in small chunks instead of loading everything at once.

This helps improve performance and reduce memory usage, especially when handling large files or real-time data.

#### **When Should You Use Data Streams?**

Use data streams when working with large amounts of data, such as:

- Reading or writing large files.
- Sending and receiving network data.
- Streaming videos.
- Processing real-time data.
- Working with data from databases or APIs.

**Example:**

When reading a large log file, a data stream can process it line by line instead of loading the entire file into memory.

### **2.3.2. Readable Streams**

A **Readable Stream** is used to read data from a source, such as a file, network, or database.

It reads data in small chunks instead of loading everything into memory.

**Common uses:**

- Reading large files.
- Handling HTTP request data.
- Reading data from databases.
- Processing real-time data, such as logs.
- Transferring or compressing data between streams.

#### **Creating a Readable Stream**

Node.js provides the `createReadStream()` method in the `fs` module.

**Syntax:**

```
const readableStream = fs.createReadStream(path[, options]);
```

**Parameters:**

- `path` - The file path to read.
- `options` - Optional settings, such as encoding and start/end positions.

Readable streams process data in chunks and emit events when data is available.

#### **Key Readable Stream Events**

**1. Data**

![alt text](image.png)

- Emitted when a chunk of data is available.
- Used to process or display the received data.

**2. End**

![alt text](image-1.png)

- Emitted when all data has been read.
- Used to perform final tasks or cleanup.

**3. Error**

![alt text](image-2.png)

- Emitted when an error occurs while reading data.
- Used to handle problems, such as file reading errors.

#### **Example: Reading a File Using a Readable Stream**

```js
const fs = require('fs');

// Create a readable stream
const readableStream = fs.createReadStream('myFile.txt', 'utf8');

// Read data in chunks
readableStream.on('data', function(data) {
  console.log('Received chunk: ' + data);
});

// When reading is complete
readableStream.on('end', function() {
  console.log('Finished reading the file');
});

// Handle errors
readableStream.on('error', function(err) {
  console.error('Error:', err);
});
```

**How it works:**

1. `fs.createReadStream()` - Creates a stream to read the file.
2. `data` - Runs when a chunk of data is received.
3. `end` - Runs when the file has been completely read.
4. `error` - Runs if an error occurs.

---

### **2.3.3. Writable Streams**

A **Writable Stream** is used to write data to a destination, such as a file or HTTP response.

It writes data in small chunks instead of storing everything in memory.

**Common uses:**

- Writing large files.
- Creating files.
- Saving application logs.
- Sending data over a network.

#### **Creating a Writable Stream**

Node.js provides the `createWriteStream()` method in the `fs` module.

**Syntax:**

```
const writableStream = fs.createWriteStream(path[, options]);
```

**Parameters:**

- `path` - The file where data will be written.
- `options` - Optional settings, such as encoding and file mode.

Writable streams write data in chunks and emit events to indicate the writing status.

#### **Key Writable Stream Events**

**1. Drain**

![alt text](image-3.png)

- Emitted when the internal buffer is empty.
- Allows the stream to accept more data.

**2. Finish**

![alt text](image-4.png)

- Emitted when all data has been written.
- Used to perform final tasks.

**3. Error**

![alt text](image-5.png)

- Emitted when an error occurs while writing data.
- Used to handle errors, such as permission issues or write failures.

#### **Example: Writing Data to a File Using a Writable Stream**

```js
// Import the File System module
const fs = require('fs');

// Create a writable stream
const writableStream = fs.createWriteStream('myFile.txt', 'utf8');

// Write data to the file
writableStream.write('Writing data into a file\n');
writableStream.write('Using a writable stream');

// Finish writing
writableStream.end();

// Handle the finish event
writableStream.on('finish', function() {
  console.log('Write operation finished.');
});

// Handle errors
writableStream.on('error', function(err) {
  console.error('Error in the writable stream: ' + err.message);
});

// Handle the drain event
writableStream.on('drain', function() {
  console.log('Writable stream buffer drained. Resuming writing.');
});
```

**Explanation:**

1. `fs.createWriteStream()` creates a writable stream for `myFile.txt`.
2. `write()` writes data to the file.
3. `end()` finishes the writing process.
4. `finish` event runs when all data is written successfully.
5. `error` event handles errors during writing.
6. `drain` event runs when the buffer is empty and ready for more data.

---

### **Career Management Highlight: Certified JavaScript Developer – Java Institute**

- You have learned intermediate JavaScript skills, including event-driven programming, file management with the FS module, and data streams in Node.js.
- JavaScript developers can work in web, server-side, mobile, and desktop application development.
- To become a certified JavaScript developer, you need advanced JavaScript knowledge and skills.
- The International Java Institute offers a certification exam for programmers and web developers.
- You must pass the exam with the required score to receive the certificate.
- Explore the exam syllabus and other requirements before taking the exam.

---

## **2.4 Creating a Web Server in Node.js**

- A web server handles user requests and provides responses, making websites and online services work.
- For example, an online shopping website uses a web server to manage shopping carts and payments.

### **You'll learn**
  - HTTP and HTTPS modules.
  - Creating an HTTP server in Node.js.
  - Handling HTTP requests and responses.
  - Building a simple task list web application that stores tasks in a file.

### **2.4.1. Introduction to HTTP and HTTPS Modules in Node.js**

\- Node.js provides HTTP and HTTPS modules to create web servers and handle communication between clients (browsers) and servers.

**1. HTTP Module**

- Creates servers that handle unencrypted HTTP requests.
- Allows clients and servers to exchange data.

**2. HTTPS Module**

- Creates secure servers by encrypting communication using SSL/TLS.
- Protects sensitive data from unauthorized access during transmission.

**SSL and TLS**

- SSL (Secure Sockets Layer) and TLS (Transport Layer Security) are security protocols.
- They create an encrypted connection between clients and servers to keep data safe.

**Event-Driven Architecture**

- Both modules use Node.js' event-driven architecture.
- They handle multiple requests asynchronously without waiting for each request to finish.
- This helps servers handle many connections efficiently and build responsive web applications.

### **2.4.2. Event-driven web server in Node.js**

![alt text](image-6.png)

**1. Start the Server**
- Initialize the Node.js application.
- Import required modules, such as HTTP.

**2. Create an HTTP Server**
- Use `http.createServer()` to create a server that can receive and respond to requests.

**3. Listen for Requests**
- The server waits for incoming client requests.

**4. Handle Incoming Requests**
- A callback function runs when a client sends a request.

**5. Read Request Data**
- The server receives data in chunks.
- The `data` event runs when each chunk arrives.

**6. Complete Request Data**
- The `end` event runs when all request data has been received.

**7. Process the Request**
- The server processes the request, such as checking headers, selecting a route, or accessing a database.

**8. Send Response to Client**
- The server sends the response using methods such as `response.writeHead()`.

**9. Close the Connection**
- Use `response.end()` to finish sending the response.
- The `finish` event runs when the response has been sent.

**10. Listen for the Next Request**
- The server waits for new requests and repeats the process.

\- This flow diagram shows the basic steps of how an HTTP server works in Node.js.      
\- The actual process may vary depending on the application's requirements and design.

---

### **2.4.3. Activity: Create an HTTP server in Node.js**

#### **How to create a web server using the HTTP module in Node.js**

```js
const http = require('http');

// Create a server
const server = http.createServer(function(req, res) {
  // Set the response header
  res.writeHead(200, { 'Content-Type': 'text/html' });

  // Write the HTML form
  res.write('<!DOCTYPE html>' +
    '<html>' +
    '<head>' +
    '<title>Login Form</title>' +
    '</head>' +
    '<body>' +
    '<h2>Login Form</h2>' +
    '<form method="POST" action="/submit">' +
    '<label for="name">Name:</label><br>' +
    '<input type="text" id="name" name="name"><br>' +
    '<label for="email">Email:</label><br>' +
    '<input type="email" id="email" name="email"><br>' +
    '<label for="password">Password:</label><br>' +
    '<input type="password" id="password" name="password"><br>' +
    '<input type="submit" value="Submit">' +
    '</form>' +
    '</body>' +
    '</html>');

  // End the response
  res.end();
});

// Define the port to listen on
const PORT = 3000;

// Start the server
server.listen(PORT, function() {
  console.log('Server running at http://localhost:' + PORT + '/');
});
```

**Steps**
1. Import the `http` module, which is used to create an HTTP server.
2. Create the server with `http.createServer`. It takes a callback function with two parameters, `req` and `res`. `req` represents the HTTP request received by the server, and `res` represents the HTTP response sent back to the client. The callback runs for each incoming request.
3. Use `res.writeHead` to set the status code and headers. The status code is 200 (request successful), and the `Content-Type` header is set to `text/html` to show the response body is HTML.
4. Use `res.write` to write the HTML content to the response: the doctype declaration, opening and closing tags, the head section with the title, and the body section with the login form.
5. Use `res.end` to end the response, signaling that all the response headers and body have been sent.
6. Set the port number to 3000, so the server listens for incoming requests on that port.
7. Call `server.listen` to start the server. When it starts listening, the callback logs a message to the console.

**To test it**
1. Run `node server.js` in the JavaScript debug terminal. The console should show `Server running at http://localhost:3000/`.
2. Open `http://localhost:3000/` to see the login form on the webpage.

---

###  **2.4.4 Handling HTTP requests and responses in Node.js**

Handling HTTP requests and responses is a core part of web development in Node.js.

An HTTP **request** (from the client) typically includes:
- Endpoint
- Method
- Headers
- Body (if any)

An HTTP **response** (from the server) typically includes:
- Status code
- Headers
- Body (if any)

The image below shows a basic example of the request and response structure.

![alt text](image-7.png)

Let’s explore how to handle HTTP requests and responses in Node.js.

| Item | HTTP Request | HTTP Response |
| --- | --- | --- |
| Description | A message sent by a client (usually a web browser) to the server to request an action, such as retrieving or submitting data. | A message sent by the server back to the client that shows the result of the request. |
| Methods / Status Codes | Common methods: • GET – Request data from a resource • POST – Submit data to a resource • PUT – Update a resource • DELETE – Remove a resource | Common status codes: • 200 (OK) – Request successful • 404 (Not Found) – Resource not found • 500 (Internal Server Error) – Server-side error |
| Headers | Provide extra information about the request (e.g., Accept for content types, User-Agent for client identification). | Provide metadata about the response (e.g., Content-Type, Content-Length, Set-Cookie). |
| Parameters | Query parameters can be added to the URL (especially with GET) to send extra data such as search terms or filters. | The server can send parameters back, often as cookies, to store state or maintain user sessions. |

**Handling HTTP Requests and Responses – Code Explanation**

```js
const http = require('http');

// Create an HTTP server
const server = http.createServer(function(req, res) {
  // Request properties: url and method
  const requestUrl = req.url;
  const requestMethod = req.method;

  // Route handling
  if (requestUrl === '/hello' && requestMethod === 'GET') {
    // Request query parameters
    const queryParams = new URLSearchParams(requestUrl.split('?')[1]);

    // Response headers
    res.writeHead(200, {
      'Content-Type': 'text/plain'
    });

    // Sending response
    res.end('Hello, ' + (queryParams.get('name') || 'World') + '!\n');
  } else {
    // If route doesn't match, send a 404 Not Found response
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found\n');
  }
});

const PORT = 3000;

// Start the server and listen on the specified port
server.listen(PORT, function() {
  console.log('Server is listening on port ' + PORT);
});
```

#### **Code Breakdown**

**1. Request properties (`url` and `method`)**
- `req.url` → contains the URL of the incoming request
- `req.method` → contains the HTTP method (GET, POST, etc.)
- The server uses these two values to decide how to handle the request

**2. Route handling**
- Checks if the URL is `/hello` **and** the method is `GET`
- If both conditions are true → handles the request
- Otherwise → sends a **404 Not Found** response

**3. Request query parameters**
- Extracts the query string from the URL using `split('?')`
- Uses `URLSearchParams` to parse the query parameters
- Example: from `/hello?name=John` it can get the value of `name`

**4. Response headers**
- `res.writeHead()` sets the status code and response headers
- First argument = status code (e.g. `200`)
- Second argument = headers object (e.g. `Content-Type`)

**5. Sending the response**
- `res.end()` sends the final response to the client and ends the response
- If the route matches → sends a greeting with the name from the query parameter (or “World” if none is provided)
- If the route does not match → sends “Not Found”

**6. Starting the server**
- The server listens on port `3000`
- Logs a message when it is ready to receive requests

---

### **2.4.5. Creating an API with JSON responses**

This example creates a simple Node.js HTTP server that:
- Listens on port **3000**
- Responds with a **JSON array of tasks** when a `GET` request is made to `/api/tasks`
- Returns a **404 Not Found** for any other request

### Code Breakdown

| Part of Code | Explanation |
|--------------|-------------|
| ```js<br>const http = require('http');<br>const server = http.createServer(function(request, response) {<br>``` | Imports the HTTP module and creates a server that can handle incoming requests. |
| ```js<br>if (request.method === 'GET' && request.url === '/api/tasks') {<br>  const tasks = [<br>    { title: 'task 1' },<br>    { title: 'task 2' },<br>  ];<br>``` | Checks if the request is a **GET** request to the endpoint `/api/tasks`. If yes, creates an array of tasks. |
| ```js<br>  response.writeHead(200, { 'Content-Type': 'application/json' });<br>  response.end(JSON.stringify(tasks));<br>} else {<br>  response.writeHead(404, { 'Content-Type': 'text/plain' });<br>  response.end('Not Found');<br>}<br>``` | **If the route matches**: Sends status `200` and returns the tasks as JSON.<br>**If the route does not match**: Sends status `404` with a plain text “Not Found” message. |
| ```js<br>const port = 3000;<br>server.listen(port, function() {<br>  console.log('API server is listening on port ' + port);<br>});<br>``` | Starts the server on port **3000** and logs a message when it is ready. |

---

### **2.4.6 Importance of the HTTPS module in Node.js**

The **HTTPS module** is used to create secure servers in Node.js.  
It encrypts data during communication using **SSL/TLS protocols**, which helps protect sensitive information and increases the trustworthiness of web applications.

#### Key benefits of using HTTPS:

**1. Data integrity and encryption**
- Encrypts data while it is being transmitted
- Protects data from being changed or intercepted during communication

**2. Authentication**
- Uses digital certificates to verify the server’s identity
- Ensures users are connecting to a legitimate and trusted server

**3. SEO benefits**
- Search engines prefer HTTPS websites
- HTTPS sites often rank higher in search results
- Can lead to more traffic and better user trust

**4. Secure cookie handling**
- Encrypts cookies during transmission
- Reduces the risk of unauthorized access to session data (such as session IDs or personal information)

---

### **2.4.7. Activity: Create a web application in Node.js**

The development of a web application for managing a task list stored in a file typically involves both front-end and back-end development. Front-end development pertains to the workings of the application’s web page, while back-end development relates to the operation of the web server.

You have studied various HTML tags, attributes, and related concepts, which will prove beneficial when working on the web page as per the application’s requirements. Additionally, you have learned about the FS module and the various file operations it can perform. This includes creating a server and handling routes, which will be useful when working on the web server in accordance with the application’s needs.

Now, it’s time to practice what you’ve learned. In this simulation, you need to create a web application in Node.js. 

---

## **Points to Remember**

### Key Concepts

**1. Event-driven programming**  
Event-driven programming is a paradigm in which the flow of a program doesn’t follow any sequential order; instead, it is determined by events.  

Some advantages of event-driven programming include:  
- It enables parallel execution and greater scalability.  
- It improves the performance of large-scale applications.  
- It promotes modularity and code reusability.

**2. EventEmitter class**  
The EventEmitter class is a built-in module in the Node.js module that enables event-driven programming capabilities. It allows the creation and handling of custom events.  

The process of handling events involves the following steps:  
- Import the events module  
- Create an instance of the EventEmitter class  
- Emit an event  
- Listen for an event  
- Remove event listeners

**3. FS module – Reading and writing files**  
The FS module provides an interface for interaction with the file system on an operating system. It allows you to perform various file operations such as reading and writing.  

Node.js provides both synchronous and asynchronous functions for reading and writing files. The functions include:  

**Synchronous file operations**  
- `readFileSync`  
- `writeFileSync`  

**Asynchronous file operations**  
- `readFile`  
- `writeFile`

**4. FS module – File and directory management**  
The FS module executes multiple CLI commands that help manage files and directories. Some methods that execute commands to manage files or directories include:  

- `fs.mkdir`: create a directory  
- `fs.existsSync`: checks file and directory existence  
- `fs.rmdir`: delete a directory  
- `fs.unlink`: delete a file  
- `fs.rename`: rename a file or a directory  
- `fs.open`: open a file

**5. Data streams**  
A data stream in Node.js is a flowing stream of data being processed. It allows you to process data in small chunks instead of loading entire large files or bodies of data at once. It helps in dealing with large amounts of data.

**6. Types of data streams**  
There are two types of data streams:  
- **Readable streams** which provide an interface for reading data from a source.  
- **Writable streams** which provide an interface for writing data to a destination.

**7. Creating an HTTP server**  
An HTTP server is created using an HTTP module. The process of creating an HTTP server involves the following steps:  
- Import the HTTP module  
- Create the HTTP server  
- Handle incoming requests  
- Start the server  
- Test the server

**8. Handling HTTP requests and responses**  
The HTTP requests are initiated by the client to perform actions on a server, and the HTTP responses are the responses sent to the client from the server.  

The process of handling requests and responses includes the following steps:  
- Request properties: url and method properties  
- Route handling  
- Request query parameters  
- Response headers  
- Sending response

**9. HTTPS module**  
The HTTPS module provides an extra layer of security by encrypting communication. This is achieved through SSL/TLS protocols that transform the HTTP server into an HTTPS server, making it ideal for protecting sensitive data during transmission.

---

**File and Data Streams**

### EventEmitter class in Node.js

| Term | Description |
|------|-------------|
| **EventEmitter class** | The EventEmitter class helps different parts of a program communicate by sending and listening for messages, called events. It's like a messenger that allows sections of code to talk to each other, making programs more interactive and responsive to specific actions or triggers. |

---

### Introduction to the FS module

| File operation | Description |
|----------------|-------------|
| **Creating a directory** | The `fs.mkdir()` method in the Node.js FS module is used to create a directory at a specified path.<br>**Syntax:** `fs.mkdir(path[, options], callback)` |
| **Checking existence of a file or a directory** | The `fs.existsSync()` method is a synchronous method that checks whether a given file or a directory exists at a specified path. The method returns a Boolean value `true` if the file or directory exists, and `false` if it doesn't exist. As it's a synchronous method, it blocks the execution of the code until the operation is complete.<br>**Syntax:** `fs.existsSync(path)` |
| **Deleting a directory** | The `fs.rmdir()` method is used to delete a directory at a specified path. Once the directory is deleted using `fs.rmdir`, it cannot be retrieved because this is a permanent operation.<br>**Syntax:** `fs.rmdir(path[, options], callback)` |
| **Deleting a file** | The `fs.unlink()` method is used to delete a file at a specified path. Once the file is deleted, it cannot be retrieved because this is a permanent operation.<br>**Syntax:** `fs.unlink(path, callback)` |
| **Renaming a file or a directory** | The `fs.rename()` method in Node.js is used to rename a file or directory at a specified path. It is also used to move the file from one path to another path.<br>**Syntax:** `fs.rename(oldpath, newpath, callback)` |
| **Creating a new file** | The `fs.writeFile()` method is used to create a new file at a specified path and write data to it asynchronously. Due to its asynchronous nature, this method allows other tasks to continue without waiting for the write process to finish, enhancing the efficiency of the Node.js application.<br>**Syntax:** `fs.writeFile(path, content[, options], callback)` |
| **Opening a file** | The `fs.open()` method is used to open a file asynchronously. The method provides a file descriptor that can be used in other file operations, such as reading and writing. This method serves as the entry point for initiating file-related tasks asynchronously in a Node.js environment.<br>**Syntax:** `fs.open(path, flag, callback)` |

---

### Synchronous file operations

| File operation | Description |
|----------------|-------------|
| **Reading a file** | The `fs.readFileSync()` method is a synchronous method used for reading the file. It blocks the execution of the code until the reading operation is complete.<br>**Syntax:** `fs.readFileSync(path[, options])` |
| **Writing data to a file** | The `writeFileSync()` method is a synchronous method used for writing data to a file. It blocks the execution of the code until the writing operation is complete.<br>**Syntax:** `fs.writeFileSync(path, content[, options])` |

---

### Asynchronous file operations

| File operation | Description |
|----------------|-------------|
| **Reading a file** | The `readFile()` method is an asynchronous method used for reading the content of the file asynchronously. It doesn't block the execution of the code; instead, it continues with the other instructions in the code without waiting for the reading operation to complete.<br>**Syntax:** `fs.readFile(path[, options], callback)` |
| **Writing data to a file** | The `writeFile()` method is an asynchronous method that is used for writing the data to a file asynchronously. It doesn't block the execution of the code; instead, it continues with the other instructions in the code without waiting for the writing operation to complete.<br>**Syntax:** `fs.writeFile(path, content[, options], callback)` |

---

### Readable streams

| Operation | Description |
|-----------|-------------|
| **Create a readable stream** | The `fs.createReadStream()` method is used to create a readable stream which provides an interface for reading data from a source, such as a file, network, or any other input.<br>**Syntax:** `fs.createReadStream(path[, options])` |

---

### Writable Streams

| Operation | Description |
|-----------|-------------|
| **Create a writable stream** | The `fs.createWriteStream()` method is used to create a writable stream which provides an interface for writing data to a destination, such as a file or an HTTP response. A writable stream allows you to send data in chunks without having to manage the entire data set in the memory, making it a power-efficient way to handle large volumes of data.<br>**Syntax:** `fs.createWriteStream(path[, options])` |

---

### Introduction to HTTP and HTTPS Modules in Node.js

| Term | Description |
|------|-------------|
| **HTTP module** | It is used to create servers that handle unencrypted HTTP requests, managing the exchange of information. |
| **HTTPS module** | It provides an extra layer of security by encrypting the communication. This is achieved through SSL/TLS protocols that transform the HTTP server into an HTTPS server, making it ideal for protecting sensitive data during transmission. |
| **SSL/TLS protocols** | Secure Sockets Layer (SSL) and Transport Layer Security (TLS) are protocols designed to provide secure communication over a computer network. They establish an encrypted connection between a client and a server, ensuring that data exchanged remains confidential and protected from unauthorized access. |