import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { appReducer, initialState, AppState } from '../redux/reducer';
import { Action, Elemento } from '../redux/acciones';
import { DbService } from './db.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  state: AppState = initialState;

  constructor(private http: HttpClient, private db: DbService) {}

  dispatch(action: Action) {
    this.state = appReducer(this.state, action);
  }

  getElementos(): Observable<Elemento[]> {
    return this.http.get<Elemento[]>('/api/elementos');
  }

  guardarElemento(nombreElemento: string): void {
    this.http.post<{ success: boolean; item: Elemento }>('/api/elementos', { nombre: nombreElemento })
      .subscribe(res => {
        if (res.success) {
          this.dispatch({ type: 'AGREGAR_ELEMENTO', payload: res.item });
          this.db.elementosOffline.add(res.item);
        }
      });
  }
}
