# Lesson 02: File System Operations in Node.js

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

## **2.3 Integrating file operations into an event-driven application**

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
