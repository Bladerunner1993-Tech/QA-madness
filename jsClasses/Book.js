class Book {
    #title;
    #author;
    #year;
  
    constructor(title, author, year) {
      this.#title = title;
      this.#author = author;
      this.#year = year;
    }
  
    get title() { return this.#title; }
    set title(value) {
      if (typeof value !== "string") throw new Error("Title must be a string");
      this.#title = value;
    }
  
    get author() { return this.#author; }
    set author(value) {
      if (typeof value !== "string") throw new Error("Author must be a string");
      this.#author = value;
    }
  
    get year() { return this.#year; }
    set year(value) {
      if (typeof value !== "number") throw new Error("Year must be a number");
      this.#year = value;
    }
  
    printInfo() {
      console.log(`${this.#title} by ${this.#author}, ${this.#year}`);
    }
  
    static findOldest(books) {
      return books.reduce((oldest, book) => book.year < oldest.year ? book : oldest);
    }
  }
  
  export default Book;