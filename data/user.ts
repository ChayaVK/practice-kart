import { randomUUID } from 'node:crypto';

export type User = { name: string; email: string; password: string };

export function newUser(changes: Partial<User> = {}): User {
  return {
    name: 'Test User',
    email: `user-${randomUUID()}@example.com`,
    password: 'Test@123',
    ...changes,
  };
}
