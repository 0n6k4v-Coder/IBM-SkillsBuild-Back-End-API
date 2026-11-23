# Module Recap: File and Data Streams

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
