// Realtime Database adapter for backend operations

import { Database } from 'firebase-admin/database';
import { DataSnapshot } from 'firebase-admin/database';

export interface IRealtimeDBAdapter {
  get(path: string): Promise<DataSnapshot>;
  set(path: string, data: unknown): Promise<void>;
  update(path: string, data: Record<string, unknown>): Promise<void>;
  remove(path: string): Promise<void>;
  onValue(path: string, callback: (snapshot: DataSnapshot) => void): () => void;
}

export class FirebaseRealtimeDBAdapter implements IRealtimeDBAdapter {
  constructor(private readonly db: Database) {}

  async get(path: string): Promise<DataSnapshot> {
    return this.db.ref(path).get();
  }

  async set(path: string, data: unknown): Promise<void> {
    await this.db.ref(path).set(data);
  }

  async update(path: string, data: Record<string, unknown>): Promise<void> {
    await this.db.ref(path).update(data);
  }

  async remove(path: string): Promise<void> {
    await this.db.ref(path).remove();
  }

  onValue(path: string, callback: (snapshot: DataSnapshot) => void): () => void {
    const ref = this.db.ref(path);
    ref.on('value', callback);
    return () => ref.off('value', callback);
  }
}

