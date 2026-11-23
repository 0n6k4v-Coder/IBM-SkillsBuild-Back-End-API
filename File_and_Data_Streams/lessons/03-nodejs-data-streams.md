# Lesson 03: Data Streams in Node.js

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

![alt text](../assets/streams/readable-data-event.png)

- Emitted when a chunk of data is available.
- Used to process or display the received data.

**2. End**

![alt text](../assets/streams/readable-end-event.png)

- Emitted when all data has been read.
- Used to perform final tasks or cleanup.

**3. Error**

![alt text](../assets/streams/readable-error-event.png)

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

![alt text](../assets/streams/writable-drain-event.png)

- Emitted when the internal buffer is empty.
- Allows the stream to accept more data.

**2. Finish**

![alt text](../assets/streams/writable-finish-event.png)

- Emitted when all data has been written.
- Used to perform final tasks.

**3. Error**

![alt text](../assets/streams/writable-error-event.png)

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
