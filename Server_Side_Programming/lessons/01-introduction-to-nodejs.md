# **Lesson 01: Introduction to Node.js**

## **What You’ll Learn**

- The role of Node.js in server-side development.
- How to build server-side applications using JavaScript and Node.js.
- How NPM manages project dependencies.
- How NPM simplifies package installation and project development.

---

## **1.1. What is Node.js?**

- JavaScript traditionally runs in web browsers.
- Node.js is a JavaScript runtime that allows JavaScript to run outside the browser.
- It enables JavaScript to be used for both client-side and server-side development.

### **The Capabilities of Node.js**

- Handles multiple connections efficiently using non-blocking I/O.
- Provides built-in APIs and libraries for server-side development.
- Supports real-time applications, such as chat apps and live feeds.
- Connects to external APIs and databases.
- Supports scalability by handling increasing numbers of connections.
- Runs on multiple operating systems, including Windows, Linux, and macOS.

> **Note:** The Node.js runtime provides the environment and resources needed to execute JavaScript outside a web browser.

---

## **1.2. Node Package Manager**

### **1.2.1. What is NPM?**

- NPM (Node Package Manager) is a package manager and online repository for JavaScript packages.
- It helps developers install, update, remove, and manage project dependencies.
- It uses `package.json` to record project information and dependencies.
- It helps maintain consistent package versions and simplifies project development.

### **1.2.2. Using NPM in a Node.js Project**

**1. Check Node.js and NPM versions**

```
node -v
npm -v
```

**2. Create and enter a project directory**

```
mkdir my-node-project
cd my-node-project
```

**3. Initialize the project**

```
npm init
```

This creates a `package.json` file to store project information and dependencies.

**4. Install Lodash**

```
npm install lodash
```

NPM downloads Lodash and adds it to the project dependencies.

**5. Use Lodash in&#x20;**`app.js`

```
// Import Lodash
const lodash = require('lodash');

// Create an array
const numbers = [1, 2, 3, 4, 5];

// Calculate the sum
const sum = lodash.sum(numbers);

// Display the result
console.log('The sum of the numbers is: ' + sum);
```

**6. Run the application**

```
node app.js
```

Output:

```
The sum of the numbers is: 15
```

## **1.3. Managing Dependencies with NPM**

NPM provides commands to manage packages in your project.

| Task                       | Command                                |
| -------------------------- | -------------------------------------- |
| Install a package          | `npm install <package-name>`           |
| Install multiple packages  | `npm install <package1> <package2>`    |
| Install a specific version | `npm install <package-name>@<version>` |
| Remove a package           | `npm uninstall <package-name>`         |
| Update packages            | `npm update`                           |

**Key takeaway:** NPM simplifies Node.js development by providing tools to install and manage reusable packages and project dependencies.

---

### **1.4. Significance of package.json**

The `package.json` file is the main configuration file of a Node.js project. It stores project information, lists dependencies, and helps developers manage and share projects consistently.

### **Key Functions of package.json**

**1. Project Metadata**

- Stores project details such as name, version, description, author, and license.
- Defines the package entry point using the `main` field.

**2. Dependency Management**

- Lists packages required by the project.
- Separates dependencies into:
  - `dependencies`: Packages needed to run the application.
  - `devDependencies`: Packages used during development, such as testing tools.

```
npm install <package-name>
npm install <package-name> --save-dev
```

**3. Version Control**

- Specifies package versions to help maintain compatibility.
- Supports version ranges, such as `^4.17.1`.
- Avoids using `*` when consistent package versions are important.

**4. Dependency Locking**

- NPM generates `package-lock.json` to record the exact installed package versions.
- Helps ensure consistent installations across development environments.

**5. Simplifying Project Setup**

- Allows developers to install all project dependencies with one command.
- After cloning a project, run:

```
git clone <repository_url>
cd my-node-project
npm install
```

**6. Publishing Packages**

- Allows developers to publish reusable Node.js packages to the NPM registry.
- Use the following command from the project directory:

```
npm publish
```

**Key takeaway:** `package.json` manages project information and dependencies, making Node.js projects easier to develop, share, maintain, and publish.

---

## **1.4. HTTP Client Libraries in Node.js**

HTTP client libraries allow Node.js applications to send HTTP requests and receive data from external APIs.

### **1. Axios**

- A popular HTTP client library for Node.js and browsers.
- Uses Promises to handle asynchronous requests.
- Automatically parses JSON responses.
- Supports request and response interceptors.

**Example: GET request**

```
const axios = require('axios');

axios.get('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.error(error);
  });
```

### **2. Node.js Built-in HTTP Module**

- Included with Node.js; no external package installation required.
- Supports sending HTTP requests and creating HTTP servers.
- Provides direct control over request and response handling.
- Requires more code to handle response data and errors.

**Example: GET request**

```
const http = require('http');

const options = {
  hostname: 'jsonplaceholder.typicode.com',
  path: '/posts/1',
  method: 'GET'
};

const req = http.request(options, res => {
  let data = '';

  res.on('data', chunk => {
    data += chunk;
  });

  res.on('end', () => {
    console.log(data);
  });
});

req.on('error', error => {
  console.error(error);
});

req.end();
```

### **3. Node-fetch**

- A lightweight HTTP client library for Node.js.
- Provides a Fetch API similar to the one used in browsers.
- Supports HTTP requests and response handling.
- Uses Promises for asynchronous operations.

**Example: GET request**

```
const fetch = require('node-fetch');

fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error(error);
  });
```

### **Summary**

| Library    | Main Characteristics                         |
| ---------- | -------------------------------------------- |
| Axios      | Easy to use, automatic JSON parsing          |
| HTTP       | Built into Node.js, no installation required |
| Node-fetch | Lightweight, Fetch API-style interface       |

---

## **Career Management Highlights: Node.js Developer**

- JavaScript developers can use Node.js to transition into back-end or full-stack development.
- Node.js offers career opportunities in API development, microservices, serverless applications, and real-time systems.
- Node.js developers are responsible for building servers, developing APIs, testing, debugging, optimizing, and maintaining applications.

### **Key Skills Required**

- JavaScript and Node.js.
- Asynchronous programming and event-driven architecture.
- RESTful API development and integration.
- Database management (MongoDB or MySQL).
- Git and version control.
- Problem-solving and communication.

### **Career Opportunities**

**1. Back-end Developer**

- Develop and maintain server-side applications and APIs.
- Work with Node.js, databases, and RESTful APIs.
- Optimize application performance and troubleshoot issues.

**2. Full-stack Developer**

- Develop both front-end and back-end applications.
- Work with HTML, CSS, JavaScript, React, and Node.js.
- Integrate APIs, manage databases, and maintain application functionality.

### **Activity: Explore Node.js Developer Jobs**

1. Visit [Indeed](https://www.indeed.com/?utm_source=chatgpt.com).
2. Search for Node.js developer or back-end developer positions.
3. Identify 2–3 interesting job opportunities.
4. List the skills and qualifications required for each position.
