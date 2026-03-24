# NestJS Demo App — PSG iTech Intern Batch 2025

A working NestJS application with **two features** (Cats & Books) that demonstrates every concept covered in the study deck.

---

## Quick Start

```bash
npm install
npm run start:dev
# → http://localhost:3000
```

---

## Project Structure

```
src/
├── main.ts                        ← Entry point (ignition switch)
├── app.module.ts                  ← Root module (composes features)
│
├── cats/                          ← Cats feature module
│   ├── interfaces/
│   │   └── cat.interface.ts       ← Type definition (TS-only, not DTO)
│   ├── dto/
│   │   └── create-cat.dto.ts      ← DTO class (survives compilation)
│   ├── cats.controller.ts         ← HTTP handlers for /cats
│   ├── cats.service.ts            ← Business logic (the provider)
│   ├── cats.module.ts             ← Feature module
│   └── cats.controller.spec.ts    ← Auto-generated unit test file
│
└── books/                         ← Books feature module
    ├── interfaces/
    │   └── book.interface.ts
    ├── dto/
    │   └── create-book.dto.ts
    ├── books.controller.ts        ← HTTP handlers for /books
    ├── books.service.ts           ← Injects CatsService (cross-module DI)
    ├── books.module.ts            ← Imports CatsModule
    └── books.controller.spec.ts
```

---

## Concepts Demonstrated

| Concept | Where |
|---|---|
| `main.ts` bootstrap | `src/main.ts` |
| `NestFactory.create()` | `src/main.ts` |
| `process.env.PORT ?? 3000` | `src/main.ts` |
| Root module composing features | `src/app.module.ts` |
| `@Injectable()` | `cats.service.ts`, `books.service.ts` |
| Constructor DI (`private` shorthand) | `cats.controller.ts`, `books.service.ts` |
| `@Controller('prefix')` | Both controllers |
| `@Get()`, `@Post()`, `@Delete()` | Both controllers |
| `@Param()` + `ParseIntPipe` | `GET /cats/:id`, `GET /books/:id` |
| `@Body()` + DTO + ValidationPipe | `POST /cats`, `POST /books` |
| `@Query()` | `GET /cats/search`, `GET /books/search` |
| `@Headers()` | `GET /cats/agent`, `GET /books/agent` |
| `@Ip()` | `GET /cats/ip`, `GET /books/ip` |
| `@Req()` | `GET /cats/info`, `GET /books/info` |
| Static `@Redirect()` | `GET /cats/old-route`, `GET /books/old-library` |
| Dynamic `@Redirect()` | `GET /cats/docs`, `GET /books/edition` |
| Route wildcard `*` | `GET /cats/legacy/*`, `GET /books/archive/*` |
| DTO class vs interface | `create-cat.dto.ts` (class) vs `cat.interface.ts` (interface) |
| `async/await` + `Promise<T>` | All GET/POST/DELETE handlers |
| `NotFoundException` (404) | `cats.service.ts`, `books.service.ts` |
| Feature module encapsulation | `cats.module.ts` exports, `books.module.ts` imports |
| Cross-module DI | `books.service.ts` injects `CatsService` from `CatsModule` |
| Singleton scope | Same `CatsService` instance shared across both modules |

---

## API Reference

### Cats — `/cats`

| Method | Route | Decorator demo | Description |
|---|---|---|---|
| GET | `/cats` | `async` + serialization | All cats |
| GET | `/cats/info` | `@Req()` | Request method + URL |
| GET | `/cats/ip` | `@Ip()` | Client IP |
| GET | `/cats/agent` | `@Headers()` | User-Agent header |
| GET | `/cats/search?breed=Persian` | `@Query()` | Filter by breed |
| GET | `/cats/old-route` | `@Redirect()` static | Redirects → /cats |
| GET | `/cats/docs?version=10` | `@Redirect()` dynamic | Dynamic redirect |
| GET | `/cats/legacy/anything` | Wildcard `*` | Catches legacy URLs |
| GET | `/cats/:id` | `@Param()` + `ParseIntPipe` | Single cat |
| POST | `/cats` | `@Body()` + DTO | Create cat |
| DELETE | `/cats/:id` | `@Param()` + 404 handling | Delete cat |

### Books — `/books`

| Method | Route | Decorator demo | Description |
|---|---|---|---|
| GET | `/books` | `async` + serialization | All books |
| GET | `/books/summary` | Cross-module DI | Books + Cats combined |
| GET | `/books/info` | `@Req()` | Request method + URL |
| GET | `/books/ip` | `@Ip()` | Client IP |
| GET | `/books/agent` | `@Headers()` | User-Agent header |
| GET | `/books/search?genre=Sci-Fi` | `@Query()` | Filter by genre |
| GET | `/books/old-library` | `@Redirect()` static | Redirects → /books |
| GET | `/books/edition?version=classic` | `@Redirect()` dynamic | Dynamic redirect |
| GET | `/books/archive/anything` | Wildcard `*` | Catches archive URLs |
| GET | `/books/:id` | `@Param()` + `ParseIntPipe` | Single book |
| POST | `/books` | `@Body()` + DTO | Create book |
| DELETE | `/books/:id` | `@Param()` + 404 handling | Delete book |

---

## Try These in Postman / curl

```bash
# Get all cats
GET http://localhost:3000/cats

# Create a cat (ValidationPipe validates body)
POST http://localhost:3000/cats
Content-Type: application/json
{ "name": "Shadow", "age": 4, "breed": "Bombay" }

# Bad data → 400 Bad Request (ValidationPipe rejects)
POST http://localhost:3000/cats
{ "name": 123, "age": "old", "breed": true }

# Query param
GET http://localhost:3000/cats/search?breed=Persian

# Param + ParseIntPipe
GET http://localhost:3000/cats/2

# Non-number → 400 (ParseIntPipe rejects)
GET http://localhost:3000/cats/abc

# Not found → 404 (NotFoundException)
GET http://localhost:3000/cats/999

# Cross-module DI demo
GET http://localhost:3000/books/summary

# Static redirect (301)
GET http://localhost:3000/cats/old-route

# Dynamic redirect
GET http://localhost:3000/cats/docs?version=10

# Wildcard route
GET http://localhost:3000/cats/legacy/some/old/path
```
