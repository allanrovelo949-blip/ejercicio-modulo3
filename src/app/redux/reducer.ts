import { Elemento, Action } from './acciones';

export interface AppState {
  elementos: Elemento[];
}

export const initialState: AppState = {
  elementos: []
};

export function appReducer(state: AppState = initialState, action: Action): AppState {
  switch (action.type) {
    case 'AGREGAR_ELEMENTO':
      return { ...state, elementos: [...state.elementos, action.payload] };
    case 'SET_ELEMENTOS':
      return { ...state, elementos: action.payload };
    default:
      return state;
  }
}
