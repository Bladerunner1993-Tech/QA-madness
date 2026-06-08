const person = {
    firstName: "Lekso",
    lastName: "Ninja",
    age: 30
  };
  
  person.email = "lekso@ninja.com";
  delete person.age;
  
  console.log(person);