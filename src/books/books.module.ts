import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { CatsModule } from '../cats/cats.module';

/**
 * BooksModule — the FEATURE MODULE for everything books-related.
 *
 * imports: [CatsModule]
 *   → BooksModule needs CatsService (from CatsModule).
 *     Importing CatsModule gives BooksModule access to whatever
 *     CatsModule exports — in this case, CatsService.
 *
 *     WITHOUT CatsModule in imports: Nest would throw:
 *     "Cannot resolve dependencies of BooksService.
 *      Please make sure CatsService is available in BooksModule."
 *
 * This demonstrates ENCAPSULATION:
 *   CatsService is private to CatsModule by default.
 *   CatsModule.exports = [CatsService] makes it public.
 *   BooksModule.imports = [CatsModule] gains access to it.
 *   Nest's IoC container reuses the SAME CatsService singleton.
 */
@Module({
  imports: [CatsModule],
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
