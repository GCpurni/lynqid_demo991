
import Dexie, { Table } from 'dexie';

export interface DataFile {
  id?: number;
  name: string;
  data: any[];
}

export class MySubClassedDexie extends Dexie {
  files!: Table<DataFile>; 

  constructor() {
    super('lynqiqDB');
    this.version(1).stores({
      files: '++id, name'
    });
  }
}

export const db = new MySubClassedDexie();
