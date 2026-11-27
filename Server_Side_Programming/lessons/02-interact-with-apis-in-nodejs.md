# **Lesson 02: Interact with APIs in Node.js**

## **About**

- Node.js uses asynchronous, non-blocking operations to handle multiple requests efficiently.
- It allows applications to perform tasks such as API calls, database queries, and file operations without blocking other processes.
- This lesson covers callbacks, Promises, async/await, asynchronous API calls, and controller functions in the MVC architecture.

---

## **2.1. Asynchronous JavaScript**

JavaScript normally executes tasks one at a time. This is called **synchronous execution**.

- **Synchronous:** Each task must finish before the next task starts.
- **Asynchronous:** JavaScript can start a time-consuming task, continue executing other code, and handle the result when the task is complete.

![alt text](assets/images/image.png)

For example, when requesting data from an API, JavaScript does not need to wait for the response before executing other tasks.

Asynchronous programming helps applications remain responsive and handle time-consuming operations efficiently.

JavaScript uses **callback functions, Promises, and async/await** to handle asynchronous operations.

---

## **2.2. Callback Functions**

A **callback function** is a function passed as an argument to another function. It is executed later, often after an operation is completed.

A **higher-order function** is a function that accepts another function as an argument or returns a function.

### **1. setTimeout()**

- Executes a callback function once after a specified delay.
- Takes two arguments: callback function and delay in milliseconds.

**Example:**

```
const delay = 2000;

console.log("Start");

setTimeout(function() {
  console.log("Delayed execution after", delay, "milliseconds");
}, delay);

console.log("End");
```

**Output:**

```
Start
End
Delayed execution after 2000 milliseconds
```

**How it works:**

1. Prints `Start`.
2. Schedules the callback to execute after 2 seconds.
3. Continues and prints `End`.
4. Executes the callback after the delay.

### **2. setInterval()**

- Executes a callback function repeatedly at a specified interval.
- Takes two arguments: callback function and interval in milliseconds.
- Use `clearInterval()` to stop repeated execution.

**Example:**

```
const interval = 1000;
let counter = 0;

console.log("Start");

const intervalId = setInterval(function() {
  counter++;

  console.log("Interval execution", counter);

  if (counter === 5) {
    clearInterval(intervalId);
  }
}, interval);

console.log("End");
```

**Output:**

```
Start
End
Interval execution 1
Interval execution 2
Interval execution 3
Interval execution 4
Interval execution 5
```

**How it works:**

1. Prints `Start`.
2. Starts a callback that executes every second.
3. Prints `End` without waiting for the intervals.
4. Repeats the callback five times.
5. Stops execution using `clearInterval()`.

**Key takeaway:** Callback functions allow JavaScript to execute code after an operation or at scheduled intervals without blocking the main program flow.

---

## **2.3. Event-driven architecture**

- **Event-driven architecture** is a programming approach where the program responds to events, such as user clicks, keyboard input, network requests, or file operations.
- An **event** is an action or occurrence that triggers specific code to execute.
- It allows applications to handle multiple operations without waiting for each one to finish.
- Node.js uses an event-driven architecture and a **non-blocking I/O model** to handle operations efficiently.

**Key terms:**

- **Single-threaded:** Executes JavaScript code on one main thread.
- **Non-blocking I/O:** Allows the program to continue running while waiting for I/O operations to complete.

### **2.3.1. Event-driven Architecture Components**

![alt text](assets/images/image-1.png)

**1. Event Emitter**

- An object that creates and emits events.
- In Node.js, the `EventEmitter` class provides this functionality.

**2. Event Queue**

- Stores events waiting to be processed.
- Helps manage the order in which events are handled.

**3. Event Loop**

- Checks for pending events and processes them when the call stack is available.
- Allows Node.js to handle asynchronous operations without blocking.

**4. Event Handler**

- A callback function that runs when a specific event occurs.
- Performs the action associated with that event.

**Key takeaway:** These components work together to detect events, schedule their processing, and execute the appropriate event handlers.

### **2.3.2. Event-Driven Process**

1. **Detection:** The system detects an input or event.
2. **Signaling:** The event is registered and queued for processing.
3. **Handling:** The corresponding event handler or listener is executed.
4. **Responding:** The handler performs the required action and produces a result.

**Note:** The runtime environment invokes the associated callback function when the event is ready to be processed.

---

## **2.4. Promises**

A **Promise** is a JavaScript object that represents the eventual success or failure of an asynchronous operation. It acts as a placeholder for a value that will be available later.

- Used for operations that take time, such as fetching data from a server.
- Makes asynchronous code more structured and readable.
- Represents either a successful result or an error.

**Example:** Like a restaurant ticket, a Promise represents your order and indicates that you will eventually receive your meal or be notified of a problem.

### **2.4.1. Components of a Promise**

![alt text](assets/images/image-2.png)

1\. **Promise Constructor**

- Creates a Promise.
- Takes an executor function with two callback functions: `resolve` and `reject`.

2\. **Resolve Function**

- Called when the operation succeeds.
- Returns the resulting value.

3\. **Reject Function**

- Called when the operation fails.
- Returns an error.

![alt text](assets/images/image-3.png)

### **2.4.2. Promise States and Methods**

A Promise has three states:

1. **Pending:** The initial state. The operation is still in progress.
2. **Fulfilled:** The operation completes successfully and returns a result.
3. **Rejected:** The operation fails and returns an error.

#### **Promise Methods**

- `.then()`: Handles a fulfilled Promise and receives the result.
- `.catch()`: Handles a rejected Promise and receives the error.

The `resolve()` and `reject()` functions control whether a Promise succeeds or fails.

#### **Creating a Promise**

```
function fetchData() {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const success = true;

      if (success) {
        const data = { message: 'Data fetched' };
        resolve(data);
      } else {
        reject(new Error('Failed to fetch data.'));
      }
    }, 2000);
  });
}
```

**How it works:**

- `fetchData()` returns a new Promise.
- `setTimeout()` simulates an asynchronous operation with a 2-second delay.
- If successful, `resolve(data)` returns the data.
- If unsuccessful, `reject(error)` returns an error.

#### **Using the Promise**

```
fetchData()
  .then(function(data) {
    console.log(data.message);
  })
  .catch(function(error) {
    console.error(error.message);
  });
```

**How it works:**

- `.then()` runs when the Promise is fulfilled and displays the returned data.
- `.catch()` runs when the Promise is rejected and displays the error message.
- Both methods can be chained to handle asynchronous results and errors.

**Expected output when successful:**

```
Data fetched
```

### **2.4.3. Chaining Promises**

Promise chaining allows multiple asynchronous operations to run in sequence. Each operation starts after the previous Promise is fulfilled.

#### **Creating Another Promise**

```
function processData(data) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const processedData = data.message.toUpperCase();
      resolve(processedData);
    }, 1000);
  });
}
```

**How it works:**

- `processData()` receives the fetched data.
- `setTimeout()` simulates a 1-second delay.
- Converts the message to uppercase.
- `resolve()` returns the processed data.

#### **Chaining Promises**

```
fetchData()
  .then(function(data) {
    console.log("Step 1: " + data.message);
    return processData(data);
  })
  .then(function(processedData) {
    console.log("Step 2: " + processedData);
  })
  .catch(function(error) {
    console.error(error.message);
  });
```

**How it works:**

1. `fetchData()` retrieves the data.
2. The first `.then()` displays the original message and returns `processData(data)`.
3. The second `.then()` displays the processed message.
4. `.catch()` handles errors from any previous step in the chain.

**Expected output:**

```
Step 1: Data fetched
Step 2: DATA FETCHED
```

**Key takeaway:** Promise chaining makes asynchronous workflows easier to read and manage by connecting operations in sequence.

---

## **2.5. Async and Await**

`async` and `await` simplify asynchronous JavaScript code by making it look more like synchronous code. They are built on top of Promises.

- `async`**:** Declares an asynchronous function that always returns a Promise.
- `await`**:** Pauses execution of the async function until a Promise is settled (fulfilled or rejected).
- `try...catch`**:** Handles errors in asynchronous operations.

### **Example: Creating a Promise**

```
function fetchData() {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const success = true;

      if (success) {
        const data = { message: 'Hello, Promise!' };
        resolve(data);
      } else {
        reject(new Error('Failed to fetch data.'));
      }
    }, 2000);
  });
}
```

- `fetchData()` returns a Promise.
- `setTimeout()` simulates a 2-second delay.
- `resolve()` returns data if successful.
- `reject()` returns an error if unsuccessful.

### **Using Async and Await**

```
async function fetchDataAsync() {
  try {
    const data = await fetchData();
    console.log(data.message);
  } catch (error) {
    console.error(error.message);
  }
}
```

**How it works:**

1. `async` declares an asynchronous function.
2. `await` waits for the `fetchData()` Promise to settle.
3. If fulfilled, the result is stored in `data`.
4. If rejected, the error is handled by `catch`.

### **Invoking the Function**

```
fetchDataAsync();
```

This calls the asynchronous function and starts the operation.

**Expected output when successful:**

```
Hello, Promise!
```

**Key takeaway:** `async` and `await` make asynchronous code easier to read and manage. They also allow you to handle errors using familiar `try...catch` blocks.

---

## **Case study: Country Explorer web application**

![alt text](assets/images/image-4.png)