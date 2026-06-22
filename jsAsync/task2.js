function fetchTodo() {
    return fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then(response => response.json());
  }
  
  function fetchUser() {
    return fetch("https://jsonplaceholder.typicode.com/users/1")
      .then(response => response.json());
  }
  
  fetchTodo()
    .then(todo => console.log("Todo:", todo))
    .catch(err => console.log("Error:", err));
  
  fetchUser()
    .then(user => console.log("User:", user))
    .catch(err => console.log("Error:", err));
  
  const allResults = Promise.all([fetchTodo(), fetchUser()])
    .then(([todo, user]) => {
      console.log("All - Todo:", todo);
      console.log("All - User:", user);
    })
    .catch(err => console.log("Error:", err));
  
  const raceResult = Promise.race([fetchTodo(), fetchUser()])
    .then(winner => console.log("Race winner:", winner))
    .catch(err => console.log("Error:", err));