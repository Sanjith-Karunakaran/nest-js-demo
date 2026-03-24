import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './interfaces/book.interface';
import { CreateBookDto } from './dto/create-book.dto';
import { CatsService } from '../cats/cats.service';

/**
 * BooksService — provider for the Books feature.
 *
 * @Injectable() registers this class with Nest's IoC container.
 *
 * CROSS-MODULE DEPENDENCY INJECTION:
 *   BooksService injects CatsService — a service from a DIFFERENT
 *   module (CatsModule). This works because:
 *     1. CatsModule exports CatsService
 *     2. BooksModule imports CatsModule
 *   Nest's IoC container sees the dependency, looks up the singleton
 *   CatsService instance it already created, and passes it in.
 *   You get the SAME instance — no duplication, no new CatsService().
 *
 * This demonstrates the MODULE SHARING / ENCAPSULATION concept:
 *   providers are private by default; exports[] makes them public.
 */
@Injectable()
export class BooksService {
  private readonly books: Book[] = [
    { id: 1, title: 'Clean Code',         author: 'Robert C. Martin', year: 2008, genre: 'Programming' },
    { id: 2, title: 'The Pragmatic Programmer', author: 'David Thomas', year: 1999, genre: 'Programming' },
    { id: 3, title: 'Dune',               author: 'Frank Herbert',    year: 1965, genre: 'Sci-Fi' },
  ];
  private nextId = 4;

  /**
   * CatsService injected here to demonstrate cross-module DI.
   * BooksService can now call any method on CatsService.
   */
  constructor(private readonly catsService: CatsService) {}

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }

  findByGenre(genre: string): Book[] {
    return this.books.filter(
      (b) => b.genre.toLowerCase() === genre.toLowerCase(),
    );
  }

  create(dto: CreateBookDto): Book {
    const newBook: Book = { id: this.nextId++, ...dto };
    this.books.push(newBook);
    return newBook;
  }

  remove(id: number): Book {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    const [removed] = this.books.splice(index, 1);
    return removed;
  }

  /**
   * Cross-module method: uses the injected CatsService
   * to return a fun summary combining both features.
   */
  getSummary() {
    const allCats = this.catsService.findAll();
    return {
      totalBooks: this.books.length,
      totalCats: allCats.length,
      message: `We track ${this.books.length} books and ${allCats.length} cats!`,
      catNames: allCats.map((c) => c.name),
    };
  }
}
