async function loadUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await response.json();
    console.log("User:", user);
  } catch (error) {
    console.error("Failed to fetch user:", error);
  }
}

loadUser();