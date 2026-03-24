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
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { Cat } from './interfaces/cat.interface';

/**
 * CatsController — handles all HTTP requests for /cats routes.
 *
 * @Controller('cats')
 *   Sets the ROUTE PREFIX. Every route in this class automatically
 *   starts with /cats. Without this you'd repeat 'cats' on every
 *   single @Get(), @Post() etc. decorator.
 *
 * DEPENDENCY INJECTION via constructor:
 *   constructor(private catsService: CatsService) {}
 *
 *   This one line does THREE things simultaneously:
 *     1. Declares a class property called catsService
 *     2. Tells Nest: "inject CatsService here"
 *     3. Assigns the injected instance to this.catsService
 *
 *   'private' is a TypeScript shorthand — the compiler expands it
 *   to a full property declaration + assignment. It's NOT a Nest
 *   feature, it's a TypeScript compiler feature.
 *
 *   Nest sees the type (CatsService), looks it up in the IoC
 *   container, and passes in the singleton instance automatically.
 *   You NEVER write: new CatsService()
 */
@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  // ──────────────────────────────────────────────────────────
  // GET /cats
  // Returns all cats as a JSON array.
  //
  // SERIALIZATION: returning an object/array → Nest automatically
  // serializes it to a JSON string and sets Content-Type: application/json.
  // You don't call JSON.stringify() yourself.
  //
  // ASYNC/AWAIT: the async keyword + Promise<Cat[]> return type.
  // Nest resolves the Promise automatically and sends the response.
  // ──────────────────────────────────────────────────────────
  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }

  // ──────────────────────────────────────────────────────────
  // GET /cats/info
  // Demonstrates @Req() — full Express request object.
  // Returns the HTTP method and URL from the raw request.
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
  // GET /cats/ip
  // Demonstrates @Ip() — extracts the client's IP address.
  // ──────────────────────────────────────────────────────────
  @Get('ip')
  getClientIp(@Ip() ip: string) {
    return { clientIp: ip };
  }

  // ──────────────────────────────────────────────────────────
  // GET /cats/agent
  // Demonstrates @Headers() — extracts a specific HTTP header.
  // ──────────────────────────────────────────────────────────
  @Get('agent')
  getUserAgent(@Headers('user-agent') userAgent: string) {
    return { userAgent };
  }

  // ──────────────────────────────────────────────────────────
  // GET /cats/search?breed=Persian
  // Demonstrates @Query() — extracts a query string parameter.
  //
  // ROUTE WILDCARD alternative use: if no breed provided,
  // falls back to returning all cats.
  // ──────────────────────────────────────────────────────────
  @Get('search')
  searchByBreed(@Query('breed') breed: string) {
    if (!breed) {
      return this.catsService.findAll();
    }
    return this.catsService.findByBreed(breed);
  }

  // ──────────────────────────────────────────────────────────
  // GET /cats/old-route  →  redirects to /cats
  // Demonstrates @Redirect() — static redirect, 301 Permanent.
  // The browser is told: "this URL has moved, go to /cats".
  // ──────────────────────────────────────────────────────────
  @Get('old-route')
  @Redirect('/cats', 301)
  legacyRedirect() {}

  // ──────────────────────────────────────────────────────────
  // GET /cats/docs?version=2
  // Demonstrates DYNAMIC @Redirect() — the returned object
  // overrides the decorator URL at runtime based on query param.
  // ──────────────────────────────────────────────────────────
  @Get('docs')
  @Redirect('https://docs.nestjs.com', 302)
  getDocs(@Query('version') version: string) {
    if (version === '10') {
      return { url: 'https://docs.nestjs.com/v10/' };
    }
    // no return → falls back to the @Redirect() decorator URL
  }

  // ──────────────────────────────────────────────────────────
  // GET /cats/legacy/*
  // Demonstrates ROUTE WILDCARD — * matches anything after 'legacy/'.
  // Use case: catch old URLs and redirect to the new path.
  // ──────────────────────────────────────────────────────────
  @Get('legacy/*')
  @Redirect('/cats', 302)
  handleLegacy() {}

  // ──────────────────────────────────────────────────────────
  // GET /cats/:id
  // Demonstrates @Param() — extracts a URL segment.
  // ParseIntPipe: transforms the string "42" → number 42.
  // This is PIPE usage — validates/transforms the param before
  // the handler runs. If "abc" is passed → 400 Bad Request.
  // ──────────────────────────────────────────────────────────
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Cat> {
    return this.catsService.findOne(id);
  }

  // ──────────────────────────────────────────────────────────
  // POST /cats
  // Demonstrates @Body() — extracts and validates the request body.
  //
  // ValidationPipe (set globally in main.ts) reads CreateCatDto,
  // validates each field using class-validator decorators.
  // Bad data → automatic 400 Bad Request with error details.
  //
  // @HttpCode(HttpStatus.CREATED) → sends 201 instead of default 200.
  // ──────────────────────────────────────────────────────────
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createCatDto: CreateCatDto): Promise<Cat> {
    return this.catsService.create(createCatDto);
  }

  // ──────────────────────────────────────────────────────────
  // DELETE /cats/:id
  // Demonstrates @Param() with ParseIntPipe again.
  // Service throws NotFoundException (404) if cat not found —
  // Nest's built-in exception filter catches it automatically.
  // ──────────────────────────────────────────────────────────
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<Cat> {
    return this.catsService.remove(id);
  }
}
