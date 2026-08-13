import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
    <div class="card p-4 max-width-form shadow-sm mx-auto my-5" style="max-width: 400px;">
      <h3 class="text-center text-primary mb-3">Iniciar Sesion</h3>
      <button (click)="ingresar()" class="btn btn-primary w-100">Simular Login</button>
    </div>
  `
})
export class LoginComponent {
  constructor(private authService: AuthService, private router: Router) {}

  ingresar(): void {
    this.authService.login();
    this.router.navigate(['/panel']);
  }
}
