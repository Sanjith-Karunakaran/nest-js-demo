import { Module } from '@nestjs/common';
import { CatsModule } from './cats/cats.module';
import { BooksModule } from './books/books.module';

/**
 * AppModule — the ROOT MODULE.
 * Think of it as the "table of contents" of the whole app.
 *
 * Nest reads this module first, then reads every module
 * in imports[], builds the full application graph, resolves
 * all dependencies, and wires everything together.
 *
 * No controllers or providers here — AppModule just composes
 * the two feature modules.
 */
@Module({
  imports: [CatsModule, BooksModule],
})
export class AppModule {}
