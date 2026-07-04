async function fetchTodo() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    return await response.json();
  }
  
  async function fetchUser() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    return await response.json();
  }
  
  async function main() {
    const todo = await fetchTodo();
    console.log("Todo:", todo);
  
    const user = await fetchUser();
    console.log("User:", user);
  
    const [allTodo, allUser] = await Promise.all([fetchTodo(), fetchUser()]);
    console.log("All - Todo:", allTodo);
    console.log("All - User:", allUser);
  
    const winner = await Promise.race([fetchTodo(), fetchUser()]);
    console.log("Race winner:", winner);
  }
  
  main();