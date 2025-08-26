# Asynchronous JavaScript

JavaScript is **single-threaded** and executes one task at a time. To avoid blocking the program (e.g., while waiting for a server response), JavaScript uses **asynchronous programming**.

---

## 1. Callbacks
A **callback** is a function passed into another function and executed later.  
Example: `examples/callbacks.js`

---

## 2. Promises
A **Promise** represents a value that may be available now, later, or never.  
Example: `examples/promises.js`

---

## 3. Async / Await
`async` and `await` make asynchronous code look synchronous.  
Example: `examples/asyncAwait.js`

---

## 4. Fetch API Example
The **fetch API** is commonly used for making HTTP requests.  
Example: `examples/fetchApi.js`

---

## 5. Handling Multiple Promises
Use `Promise.all()` when you want to run multiple asynchronous tasks in parallel.  
Example: `examples/multiplePromises.js`

---

## Summary
- **Callbacks** → simple but can get messy  
- **Promises** → cleaner and chainable  
- **Async/Await** → modern and recommended  
- **fetch API** → for HTTP requests  
- **Promise.all()** → handle multiple tasks together  

---


