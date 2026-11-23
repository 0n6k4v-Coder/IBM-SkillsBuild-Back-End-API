# Lesson 04: HTTP and HTTPS Servers in Node.js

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

![alt text](../assets/http-server/server-lifecycle.png)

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

![alt text](../assets/http-server/request-response.png)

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
