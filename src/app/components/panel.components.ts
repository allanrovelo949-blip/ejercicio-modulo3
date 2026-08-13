import { Component, Inject, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { APP_CONFIG, LoggerBase } from '../services/inyeccion';

@Component({
  selector: 'app-panel',
  template: `
    <div class="card p-4 shadow-sm mb-4">
      <h4 class="text-success mb-3">Panel Protegido</h4>
      <p class="text-muted small">Configuracion Inyectada: {{ config }}</p>
      <div class="input-group mb-3">
        <input type="text" #txtNombre class="form-control" placeholder="Nuevo elemento">
        <button (click)="crear(txtNombre.value); txtNombre.value=''" class="btn btn-success">Enviar Backend</button>
      </div>
      <ul class="list-group">
        <li *ngFor="let item of apiService.state.elementos" class="list-group-item">
          {{ item.nombre }}
        </li>
      </ul>
    </div>
  `
})
export class PanelComponent implements OnInit {
  constructor(
    public apiService: ApiService,
    private logger: LoggerBase,
    @Inject(APP_CONFIG) public config: string
  ) {}

  ngOnInit(): void {
    this.logger.log('Cargando panel');
    this.apiService.getElementos().subscribe(datos => {
      this.apiService.dispatch({ type: 'SET_ELEMENTOS', payload: datos });
    });
  }

  crear(valor: string): void {
    if (valor.trim()) {
      this.apiService.guardarElemento(valor);
    }
  }
}
