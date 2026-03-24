/**
 * Book interface — shape of a Book object used internally in the service.
 * Used for type-checking within TypeScript only (fine here — not a DTO).
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
}
