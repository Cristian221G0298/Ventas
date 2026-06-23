import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  template: `
    <div class="app-layout" *ngIf="estaLogueado(); else soloContenido">
      <nav class="sidebar">
        <div class="logo">SalesApp</div>
        <a routerLink="/dashboard" routerLinkActive="active"><span class="icon">📊</span> Dashboard</a>
        <a routerLink="/clientes" routerLinkActive="active"><span class="icon">👥</span> Clientes</a>
        <a routerLink="/ventas" routerLinkActive="active"><span class="icon">💰</span> Ventas</a>
        <a routerLink="/pagos" routerLinkActive="active"><span class="icon">💳</span> Pagos</a>
        <div class="sidebar-footer">
          <button class="btn-logout" (click)="logout()">🚪 Cerrar sesión</button>
        </div>
      </nav>
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
    <ng-template #soloContenido>
      <router-outlet />
    </ng-template>
  `,
  styles: [`
    :host { display: block; height: 100vh; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    .app-layout { display: flex; height: 100vh; }
    .sidebar { width: 220px; background: #1e1b4b; color: #c7d2fe; display: flex; flex-direction: column; padding: 0; flex-shrink: 0; }
    .logo { padding: 1.5rem 1.25rem 1rem; font-size: 1.1rem; font-weight: 700; color: #fff; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 0.5rem; }
    .sidebar a { display: flex; align-items: center; gap: 10px; padding: 10px 1.25rem; text-decoration: none; color: #a5b4fc; font-size: 0.9rem; font-weight: 500; transition: all 0.15s; }
    .sidebar a:hover { background: rgba(255,255,255,0.07); color: #fff; }
    .sidebar a.active { background: rgba(99,102,241,0.3); color: #fff; border-right: 3px solid #818cf8; }
    .icon { font-size: 1rem; }
    .main-content { flex: 1; overflow-y: auto; background: #f8fafc; }
    .sidebar-footer { margin-top: auto; padding: 1rem 1.25rem; border-top: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 10px; }
    .user-info { display: flex; align-items: center; gap: 8px; }
    .user-avatar { font-size: 1.1rem; }
    .user-name { font-size: 0.8rem; color: #c7d2fe; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .btn-logout { background: rgba(239,68,68,0.15); color: #fca5a5; border: 1px solid rgba(239,68,68,0.3); padding: 8px 12px; border-radius: 8px; font-size: 0.8rem; cursor: pointer; text-align: left; transition: all 0.15s; }
    .btn-logout:hover { background: rgba(239,68,68,0.25); color: #fecaca; }
  `]
})
export class AppComponent {
  estaLogueado() { return this.authSvc.isLoggedIn(); }
  constructor(private authSvc: AuthService) {}
  logout() { this.authSvc.logout(); }
}
