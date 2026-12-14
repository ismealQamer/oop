import { Book } from "./Book";
import { Member } from "./Member";

export class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public addMember(member: Member): void {
        this.members.push(member);
    }

    public borrowBook(memberId: number, bookId: number): void {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);

        if (!member.canBorrowMore()) {
            throw new Error(`${member.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
        }

        book.markBorrowed();
        member.addBorrowedBook(book);
    }

    public returnBook(memberId: number, bookId: number): void {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);

        member.removeBorrowedBook(book.id);
        book.markReturned();
    }

    public listAvailable(): Book[] {
        return this.books.filter((book) => book.isAvailable);
    }

    private findBook(bookId: number): Book {
        const book = this.books.find((b) => b.id === bookId);
        if (!book) {
            throw new Error(`Book #${bookId} not found.`);
        }
        return book;
    }

    private findMember(memberId: number): Member {
        const member = this.members.find((m) => m.memberId === memberId);
        if (!member) {
            throw new Error(`Member #${memberId} not found.`);
        }
        return member;
    }
}