function fetchData(callback) {
  console.log("Fetching data...");

  setTimeout(() => {
    const data = { user: "David", age: 40 };
    callback(data);
  }, 2000);
}

fetchData((result) => {
  console.log("Data received:", result);
});