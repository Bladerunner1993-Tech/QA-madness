const users = [
    { name: "Lekso", email: "lekso@mail.com", age: 30 },
    { name: "Anna", email: "anna@mail.com", age: 25 },
    { name: "John", email: "john@mail.com", age: 35 }
  ];
  
  for (const { name, email, age } of users) {
    console.log(name, email, age);
  }