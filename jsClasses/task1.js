import Book from "./Book.js";
import EBook from "./EBook.js";

// Create Book instances
const book1 = new Book("The Hobbit", "Tolkien", 1937);
const book2 = new Book("1984", "Orwell", 1949);
book1.printInfo();
book2.printInfo();

// Create EBook instance
const ebook1 = new EBook("Dune", "Herbert", 1965, "PDF");
ebook1.printInfo();

// Use getters and setters
console.log(book1.title);
book1.title = "The Lord of the Rings";
book1.printInfo();

// Static method - find oldest
const oldest = Book.findOldest([book1, book2, ebook1]);
console.log("Oldest book:");
oldest.printInfo();

// Static method - convert Book to EBook
const ebook2 = EBook.fromBook(book2, "EPUB");
console.log("Converted to EBook:");
ebook2.printInfo();