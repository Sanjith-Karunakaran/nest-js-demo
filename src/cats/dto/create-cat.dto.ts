import { IsString, IsInt, Min, Max } from 'class-validator';

/**
 * CreateCatDto — Data Transfer Object for creating a cat.
 *
 * WHY A CLASS AND NOT AN INTERFACE?
 * TypeScript interfaces disappear completely after compilation.
 * Classes survive compilation — they exist as real objects at runtime.
 * Nest's ValidationPipe needs to inspect the type at runtime to
 * validate each field. Without a class, it sees just a plain Object
 * with no shape and cannot validate anything.
 *
 * @IsString()  → field must be a string
 * @IsInt()     → field must be an integer
 * @Min / @Max  → numeric range constraints
 */
export class CreateCatDto {
  @IsString()
  name: string;

  @IsInt()
  @Min(0)
  @Max(30)
  age: number;

  @IsString()
  breed: string;
}
