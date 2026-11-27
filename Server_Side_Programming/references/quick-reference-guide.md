# Server-Side Programming — Quick Reference Guide

## Node Package Manager

| Term | Description |
|---|---|
| **NPM** | A package manager for JavaScript, primarily used to manage packages and dependencies in Node.js projects. |

## Significance of `package.json`

| Function | Description |
|---|---|
| **Provide metadata** | Stores project information such as name, version, description, author, and license. |
| **Dependency management** | Lists the external packages used by the project. |
| **Version control** | Specifies project dependencies and their versions. |
| **Dependency locking** | NPM automatically generates `package-lock.json` to lock installed package versions and maintain consistency. |
| **Simplify project setup** | Helps other developers set up the project by cloning the repository and running `npm install`. |
| **Publish packages to the NPM registry** | Allows developers to share reusable code and libraries. Create an NPM account and run `npm publish` to publish a package. |

## HTTP Client Libraries in Node.js

| Library | Description |
|---|---|
| **Axios** | A popular HTTP client for Node.js and browsers. It provides a simple interface, automatic JSON parsing, response interceptors, and a Promise-based API. |
| **Node.js built-in HTTP module** | A built-in module for creating HTTP servers and handling requests. It provides control over requests and edge cases, and supports interaction with external APIs without external dependencies. |
| **node-fetch** | A lightweight library for Node.js that provides a simplified Fetch API-style interface. |

## Callback Functions

| Function | Description |
|---|---|
| **Callback functions** | Functions passed as arguments to other functions and executed later. They define what happens after an operation completes without blocking program execution. |
| **Higher-order functions** | Functions that take other functions as arguments or return functions as results. |

## Event-Driven Architecture

| Component | Description |
|---|---|
| **Event emitter** | An object that emits events and allows listeners to be attached. Listeners register handlers that run when a specific event is emitted. |
| **Event queue** | A holding area for events waiting to be processed asynchronously. It is also known as the message queue or task queue. |
| **Event loop** | Checks for pending events and dispatches them for processing, allowing Node.js to handle events without blocking. |
| **Event handler** | Processes a specific event by performing the required actions or computations. |

## Promises

| Component | Description |
|---|---|
| **Promise constructor** | Takes an executor function with two callback functions: `resolve` and `reject`. |
| **Resolve function** | Called when an operation succeeds and provides the resulting value. |
| **Reject function** | Called when an operation fails and provides the error. |

## Async and Await

| Keyword | Description |
|---|---|
| **`async`** | Declares an asynchronous function. An async function always returns a Promise. |
| **`await`** | Used inside an async function to pause that function until a Promise is settled (fulfilled or rejected), then continue with the next steps. |
