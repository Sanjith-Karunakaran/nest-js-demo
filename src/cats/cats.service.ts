import { Injectable, NotFoundException } from '@nestjs/common';
import { Cat } from './interfaces/cat.interface';
import { CreateCatDto } from './dto/create-cat.dto';

/**
 * CatsService — the PROVIDER.
 *
 * @Injectable() tells Nest's IoC container:
 * "This class is managed by me. Create it once, store it,
 *  and inject it wherever it's needed."
 *
 * Without @Injectable() Nest won't know this class is a provider
 * and won't be able to inject it anywhere.
 *
 * This service holds all the business logic (in-memory storage
 * for this demo — in a real app this would call a database).
 *
 * SINGLETON: Nest creates ONE instance of CatsService and reuses
 * it across the entire app. Both CatsController and any other
 * class that injects CatsService get the SAME instance.
 */
@Injectable()
export class CatsService {
  // In-memory "database" for this demo
  private readonly cats: Cat[] = [
    { id: 1, name: 'Tom',   age: 3, breed: 'Persian' },
    { id: 2, name: 'Luna',  age: 1, breed: 'Siamese' },
    { id: 3, name: 'Mochi', age: 2, breed: 'Scottish Fold' },
  ];
  private nextId = 4;

  /** Return all cats */
  findAll(): Cat[] {
    return this.cats;
  }

  /** Find a single cat by ID — throws 404 if not found */
  findOne(id: number): Cat {
    const cat = this.cats.find((c) => c.id === id);
    if (!cat) {
      throw new NotFoundException(`Cat with id ${id} not found`);
    }
    return cat;
  }

  /** Filter cats by breed */
  findByBreed(breed: string): Cat[] {
    return this.cats.filter(
      (c) => c.breed.toLowerCase() === breed.toLowerCase(),
    );
  }

  /** Create and store a new cat */
  create(dto: CreateCatDto): Cat {
    const newCat: Cat = { id: this.nextId++, ...dto };
    this.cats.push(newCat);
    return newCat;
  }

  /** Delete a cat by ID */
  remove(id: number): Cat {
    const index = this.cats.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Cat with id ${id} not found`);
    }
    const [removed] = this.cats.splice(index, 1);
    return removed;
  }
}
