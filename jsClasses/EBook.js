import Book from "./Book.js";

class EBook extends Book {
  #format;

  constructor(title, author, year, format) {
    super(title, author, year);
    this.#format = format;
  }

  get format() { return this.#format; }
  set format(value) {
    if (typeof value !== "string") throw new Error("Format must be a string");
    this.#format = value;
  }

  printInfo() {
    console.log(`${this.title} by ${this.author}, ${this.year}, format: ${this.#format}`);
  }

  static fromBook(book, format) {
    return new EBook(book.title, book.author, book.year, format);
  }
}

export default EBook;