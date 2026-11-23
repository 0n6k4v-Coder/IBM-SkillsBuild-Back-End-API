# **Lesson 01 Event-Driven Programming in Node.js**

## **About Lesson**

- learn about event-driven programming.
- learn how different between  event-driven programming and sequential programming.
- learn about the advantages of event-driven programming.
- learn about the EventEmitter class.
- learn how to create and handle custom events in Node.js.

## **1.1 Sequential vs Event-Driven Programming**

These two approaches determine how applications process instructions and respond to user actions or system events.

### **Sequential Programming**

- Runs tasks one after another in a fixed order
- Performs I/O operations synchronously (waits for each task to finish)
- Server becomes idle while waiting for resources

### **Event-Driven Programming**

- Reacts to events (user clicks, messages, system signals, etc.)
- Executes tasks asynchronously
- Server can continue working without waiting
- Better responsiveness and real-time performance
- Improves scalability for large applications
- Promotes modularity and code reusability
- Makes code easier to manage, maintain, and debug

**Best suited for:**
- Interactive GUIs
- Client-server interactions
- Handling asynchronous requests
- Updating UI elements in real time

### **Advantages of Event-Driven Programming**

- **Parallel execution & scalability** – Can handle multiple tasks at the same time
- **Better performance** – Efficiently manages events and asynchronous operations
- **Modularity & reusability** – Easier to maintain and reuse code
- **Real-time responsiveness** – Responds instantly to user actions and events
- **Efficient resource use** – Avoids unnecessary waiting and improves overall performance

---

## **1.2 EventEmitter class in Node.js**

### **Overview**
- Core of event-driven programming in Node.js
- Built-in Node.js module
- Lets you create custom events and listen for them
- Helps different parts of a program communicate by sending and receiving events
- Makes programs more interactive and responsive

### **Steps to create and handle custom events**

**1. Import the events module**

```js
const EventEmitter = require('events');
```

This gives you access to the EventEmitter class.

**2. Create an instance**

```js
const myEmitter = new EventEmitter();
```

This creates an object that can emit and listen to events.

**3. Listen for an event**

```js
const customEventListener = function() {
  console.log('Custom event was emitted!');
};

myEmitter.on('customEvent', customEventListener);
```

The `on()` method registers a function that runs when the event happens.

**4. Emit an event**

```js
myEmitter.emit('customEvent');
```

This triggers the event and runs all the listeners attached to it.

### **Tip: Removing event listeners**

To avoid memory leaks, remove listeners when you no longer need them:

```js
myEmitter.removeListener('customEvent', customEventListener);
```

You can also remove all listeners for an event with `removeAllListeners()`.

---

## **1.3 How to emit and listen to events**

### **Steps**

**1. Import the required modules**
- `axios` → to make HTTP requests to the REST Countries API  
- `EventEmitter` → to create and handle custom events

**2. Create an EventEmitter instance**
```js
const countryAPI = new EventEmitter();
```
This object will be used to emit and listen to events related to the country data.

**3. Define an asynchronous function to fetch data**
```js
countryAPI.fetchData = async function () { ... }
```
- Uses `async/await` with `axios` to get data from the API  
- If successful → emits a `'data'` event with the countries  
- If failed → emits an `'error'` event with the error

**4. Register event listeners**
```js
countryAPI.on('data', ...)   // runs when data is successfully fetched
countryAPI.on('error', ...)  // runs when an error occurs
```

**5. Start the process**
```js
countryAPI.fetchData();
```
This triggers the function, which emits the appropriate event. The listeners then respond.

---

### **Complete Code**

```js
const axios = require('axios');
const EventEmitter = require('events');

const countryAPI = new EventEmitter();

countryAPI.fetchData = async function () {
  try {
    const response = await axios.get('https://restcountries.com/v3.1/all');
    const countries = response.data;

    // Emit 'data' event with the fetched countries
    countryAPI.emit('data', countries);
  } catch (error) {
    // Emit 'error' event if there's an issue with the request
    countryAPI.emit('error', error);
  }
};

// Event: 'data' - handle the fetched countries
countryAPI.on('data', function(countries) {
  console.log('Fetched Countries:', countries);
});

// Event: 'error' - handle errors
countryAPI.on('error', function(error) {
  console.error('Error Fetching Data:', error.message);
});

// Fetch data
countryAPI.fetchData();
```

---

## **1.4 Career management highlight: Transferable skills**

Event-driven programming is a **transferable skill**.  
It is supported by many programming languages and technologies, so the basic principles you learn can be applied in different domains and languages.

### **Common applications**

- **Web development**  
  Creating interactive user interfaces and handling user actions (clicks, form submissions)

- **Networking**  
  Asynchronous communication and managing multiple concurrent connections

- **GUIs**  
  Making applications responsive by handling user inputs

- **Mobile development**  
  Handling touch gestures and managing background processes

- **Real-time systems & robotics**  
  Responding quickly to events and managing sensor inputs

Because of its wide use, understanding event-driven programming helps you build more flexible and responsive software across many fields.

---

## **1.5 Summary and Looking Ahead**

In this lesson, you learned:
- The difference between traditional and event-driven programming
- The advantages of event-driven programming
- The EventEmitter class and how to create and handle events in Node.js

**Next lesson:**  
You will learn about file operations and how to read and write files using the FS module.