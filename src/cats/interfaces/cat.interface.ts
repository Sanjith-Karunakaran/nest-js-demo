/**
 * Cat interface — defines the shape of a Cat object.
 *
 * NOTE: This is fine to use as a TYPE DEFINITION inside services.
 * The problem with interfaces only arises when using them as DTOs
 * for runtime validation (they disappear after TS compilation).
 * Here we only use it for internal type-checking — perfectly fine.
 */
export interface Cat {
  id: number;
  name: string;
  age: number;
  breed: string;
}
