import { Book } from "./Book";
import { Library } from "./Library";
import { Member } from "./Member";

const library = new Library();

const b1 = new Book("Clean Code", "Robert Martin", 2008, "978-0132350884");
const b2 = new Book("The Pragmatic Programmer", "Andrew Hunt", 1999);
const b3 = new Book("Refactoring", "Martin Fowler", 2018);
const b4 = new Book("Design Patterns", "Erich Gamma", 1994);

[b1, b2, b3, b4].forEach((book) => library.addBook(book));

const ahmed = new Member("Ahmed");
const sara = new Member("Sara");
library.addMember(ahmed);
library.addMember(sara);

console.log(b1.describe());

try {
    library.borrowBook(ahmed.memberId, b1.id);
    console.log(`${ahmed.name} borrowed "${b1.title}"`);

    library.borrowBook(ahmed.memberId, b2.id);
    console.log(`${ahmed.name} borrowed "${b2.title}"`);

    library.borrowBook(ahmed.memberId, b3.id);
    console.log(`${ahmed.name} borrowed "${b3.title}"`);


    library.borrowBook(ahmed.memberId, b4.id);
} catch (error) {
    if (error instanceof Error) {
        console.log(`Error: ${error.message}`);
    }
}


library.returnBook(ahmed.memberId, b2.id);
console.log(`${ahmed.name} returned "${b2.title}" (borrowed count: ${ahmed.borrowedCount})`);

console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);