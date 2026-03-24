import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Query,
  Headers,
  Ip,
  Req,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Redirect,
} from '@nestjs/common';
import type { Request } from 'express';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { Book } from './interfaces/book.interface';

/**
 * BooksController — handles all HTTP requests for /books routes.
 *
 * @Controller('books') sets the route prefix.
 * All routes in this class automatically start with /books.
 *
 * DEPENDENCY INJECTION:
 *   constructor(private booksService: BooksService) {}
 *   Nest reads the constructor parameter type → BooksService
 *   Looks it up in the IoC container → returns the singleton
 *   The 'private' keyword is a TypeScript shorthand that:
 *     1. Declares the property
 *     2. Assigns the injected value
 *   All in one line.
 */
@Controller('books')
export class BooksController {
  constructor(private booksService: BooksService) {}

  // ──────────────────────────────────────────────────────────
  // GET /books
  // Returns all books. Nest serializes the array to JSON.
  //
  // ASYNC: returns Promise<Book[]> — Nest resolves it automatically.
  // ──────────────────────────────────────────────────────────
  @Get()
  async findAll(): Promise<Book[]> {
    return this.booksService.findAll();
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/summary
  // Cross-module demo: BooksService uses the CatsService
  // (injected from CatsModule) to produce a combined summary.
  // ──────────────────────────────────────────────────────────
  @Get('summary')
  getSummary() {
    return this.booksService.getSummary();
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/info
  // @Req() — full Express request object.
  // ──────────────────────────────────────────────────────────
  @Get('info')
  getRequestInfo(@Req() req: Request) {
    return {
      method: req.method,
      url: req.url,
      host: req.headers.host,
    };
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/ip
  // @Ip() — client's IP address.
  // ──────────────────────────────────────────────────────────
  @Get('ip')
  getClientIp(@Ip() ip: string) {
    return { clientIp: ip };
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/agent
  // @Headers() — a specific HTTP header value.
  // ──────────────────────────────────────────────────────────
  @Get('agent')
  getUserAgent(@Headers('user-agent') userAgent: string) {
    return { userAgent };
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/search?genre=Sci-Fi
  // @Query() — extracts a query string parameter.
  // ──────────────────────────────────────────────────────────
  @Get('search')
  search(@Query('genre') genre: string) {
    if (!genre) {
      return this.booksService.findAll();
    }
    return this.booksService.findByGenre(genre);
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/old-library  →  static redirect to /books
  // @Redirect() with 301 (Moved Permanently).
  // ──────────────────────────────────────────────────────────
  @Get('old-library')
  @Redirect('/books', 301)
  legacyRedirect() {}

  // ──────────────────────────────────────────────────────────
  // GET /books/edition?version=classic
  // Dynamic redirect — returned object overrides @Redirect().
  // ──────────────────────────────────────────────────────────
  @Get('edition')
  @Redirect('/books', 302)
  getEdition(@Query('version') version: string) {
    if (version === 'classic') {
      return { url: '/books/search?genre=Sci-Fi' };
    }
    // falls back to /books
  }

  // ──────────────────────────────────────────────────────────
  // GET /books/archive/*
  // Route wildcard — * matches anything after 'archive/'.
  // ──────────────────────────────────────────────────────────
  @Get('archive/*')
  @Redirect('/books', 302)
  handleArchive() {}

  // ──────────────────────────────────────────────────────────
  // GET /books/:id
  // @Param() + ParseIntPipe — URL segment + type transformation.
  // ParseIntPipe validates "123" → 123. "abc" → 400 Bad Request.
  // ──────────────────────────────────────────────────────────
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Book> {
    return this.booksService.findOne(id);
  }

  // ──────────────────────────────────────────────────────────
  // POST /books
  // @Body() + CreateBookDto + ValidationPipe (global).
  // ValidationPipe validates fields at runtime using the class.
  // @HttpCode(201) — sends HTTP 201 Created.
  // ──────────────────────────────────────────────────────────
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createBookDto: CreateBookDto): Promise<Book> {
    return this.booksService.create(createBookDto);
  }

  // ──────────────────────────────────────────────────────────
  // DELETE /books/:id
  // Throws NotFoundException (404) if not found — Nest's exception
  // filter catches it and returns a structured error response.
  // ──────────────────────────────────────────────────────────
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<Book> {
    return this.booksService.remove(id);
  }
}
