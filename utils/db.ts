import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type OrderRow = { product: string; quantity: number; total: number; status: string; cancel_reason: string | null };

export function findOrder(id: number) {
  const db = new DatabaseSync(path.join(__dirname, '..', 'shop.db'), { readOnly: true });
  try {
    return db
      .prepare('SELECT product, quantity, total, status, cancel_reason FROM orders WHERE id = ?')
      .get(id) as OrderRow | undefined;
  } finally {
    db.close();
  }
}
