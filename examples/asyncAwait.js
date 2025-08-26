function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ user: "David", age: 40 });
    }, 2000);
  });
}

async function getData() {
  try {
    console.log("Fetching data...");
    const data = await fetchData();
    console.log("Data received:", data);
  } catch (error) {
    console.log(error);
  }
}

getData();