class TodoService {
    async fetchTodo() {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      return await response.json();
    }
  }
  
  class UserService {
    async fetchUser() {
      const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
      return await response.json();
    }
  }
  
  async function main() {
    const todoService = new TodoService();
    const userService = new UserService();
  
    const todo = await todoService.fetchTodo();
    console.log("Todo:", todo);
  
    const user = await userService.fetchUser();
    console.log("User:", user);
  }
  
  main();