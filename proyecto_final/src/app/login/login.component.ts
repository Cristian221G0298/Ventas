import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-bg">
      <div class="login-card">
        <div class="login-logo">
          <span class="logo-icon">💼</span>
          <h1>SalesApp</h1>
          <p>Inicia sesión para continuar</p>
        </div>
        <div class="form-group">
          <label>Correo</label>
          <input class="input" type="email" [(ngModel)]="correo" placeholder="correo@ejemplo.com" (keydown.enter)="onLogin()" />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <div class="password-wrap">
            <input class="input" [type]="mostrarPass ? 'text' : 'password'" [(ngModel)]="password" placeholder="••••••" (keydown.enter)="onLogin()" />
            <button class="toggle-pass" type="button" (click)="mostrarPass = !mostrarPass">{{ mostrarPass ? '🙈' : '👁️' }}</button>
          </div>
        </div>
        <div *ngIf="error" class="error-msg">{{ error }}</div>
        <button class="btn-login" (click)="onLogin()" [disabled]="cargando">
          <span *ngIf="cargando"><span class="spinner"></span> Entrando…</span>
          <span *ngIf="!cargando">Iniciar sesión</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .login-bg { min-height: 100vh; background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%); display: flex; align-items: center; justify-content: center; padding: 1rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    .login-card { background: #fff; border-radius: 16px; padding: 2.5rem 2rem; width: 100%; max-width: 380px; box-shadow: 0 25px 50px rgba(0,0,0,0.3); }
    .login-logo { text-align: center; margin-bottom: 2rem; }
    .logo-icon { font-size: 2.5rem; }
    .login-logo h1 { font-size: 1.5rem; font-weight: 700; color: #1e1b4b; margin: 0.5rem 0 0.25rem; }
    .login-logo p { font-size: 0.875rem; color: #6b7280; margin: 0; }
    .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 1rem; }
    .form-group label { font-size: 0.8rem; font-weight: 600; color: #374151; }
    .input { padding: 10px 14px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 0.9rem; outline: none; width: 100%; box-sizing: border-box; }
    .input:focus { border-color: #4f46e5; }
    .password-wrap { position: relative; }
    .password-wrap .input { padding-right: 42px; }
    .toggle-pass { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 1rem; padding: 0; }
    .error-msg { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 10px 14px; border-radius: 8px; font-size: 0.82rem; margin-bottom: 1rem; }
    .btn-login { width: 100%; background: #4f46e5; color: #fff; border: none; padding: 12px; border-radius: 8px; font-size: 0.9rem; font-weight: 600; cursor: pointer; margin-bottom: 1rem; }
    .btn-login:hover:not(:disabled) { background: #4338ca; }
    .btn-login:disabled { opacity: 0.6; cursor: not-allowed; }
    .spinner { display: inline-block; width: 12px; height: 12px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.6s linear infinite; vertical-align: middle; margin-right: 4px; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class LoginComponent {
  correo = '';
  password = '';
  error = '';
  cargando = false;
  mostrarPass = false;

  constructor(private authSvc: AuthService, private router: Router) {}

  onLogin() {
    this.error = '';
    if (!this.correo.trim() || !this.password.trim()) { this.error = 'Por favor ingresa correo y contraseña.'; return; }
    this.cargando = true;
    this.authSvc.login(this.correo.trim(), this.password).subscribe({
      next: () => { this.cargando = false; this.router.navigate(['/dashboard']); },
      error: () => { this.cargando = false; this.error = 'Correo o contraseña incorrectos.'; },
    });
  }
}
