import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

/**
 * CatsModule — the FEATURE MODULE for everything cats-related.
 *
 * A module is a "box" that groups related things together.
 * All cats code lives here — controller, service, DTOs, interfaces.
 *
 * providers: [CatsService]
 *   → Nest creates and manages CatsService inside this module.
 *     CatsService is PRIVATE to this module by default.
 *
 * controllers: [CatsController]
 *   → Nest registers CatsController and maps its routes.
 *
 * exports: [CatsService]
 *   → Makes CatsService available to OTHER modules that import
 *     CatsModule. Without this, CatsService would be invisible
 *     outside this module (encapsulation by design).
 *     BooksModule imports CatsModule and uses CatsService.
 */
@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}
