import { Injectable } from '@angular/core';
import Dexie from 'dexie';
import { Elemento } from '../redux/acciones';

@Injectable({
  providedIn: 'root'
})
export class DbService extends Dexie {
  elementosOffline!: Dexie.Table<Elemento, string>;

  constructor() {
    super('AppDatabase');
    this.version(1).stores({
      elementosOffline: 'id, nombre'
    });
  }
}
