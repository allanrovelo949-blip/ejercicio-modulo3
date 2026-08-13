export interface Elemento {
  id: string;
  nombre: string;
}

export type Action =
  | { type: 'AGREGAR_ELEMENTO'; payload: Elemento }
  | { type: 'SET_ELEMENTOS'; payload: Elemento[] };
