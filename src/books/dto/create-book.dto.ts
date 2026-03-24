import { IsString, IsInt, Min, Max } from 'class-validator';

/**
 * CreateBookDto — Data Transfer Object for creating a book.
 *
 * A CLASS (not interface) so it survives TypeScript compilation
 * and ValidationPipe can inspect and validate it at runtime.
 */
export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsInt()
  @Min(1000)
  @Max(new Date().getFullYear())
  year: number;

  @IsString()
  genre: string;
}
