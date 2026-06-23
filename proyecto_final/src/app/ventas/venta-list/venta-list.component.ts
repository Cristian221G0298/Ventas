import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { VentaService } from '../../services/venta.service';
import { Venta } from '../../models';

@Component({
  selector: 'app-venta-list',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe, DatePipe],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Ventas</h1>
          <p class="subtitle">Historial y gestión de ventas</p>
        </div>
        <button class="btn-primary" (click)="nueva()">+ Nueva Venta</button>
      </div>

      <!-- Resumen rápido -->
      <div class="stats-row" *ngIf="!loading && ventas.length > 0">
        <div class="stat-card">
          <span class="stat-label">Total de ventas</span>
          <span class="stat-value">{{ ventas.length }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Ingresos totales</span>
          <span class="stat-value">{{ totalIngresos | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Venta promedio</span>
          <span class="stat-value">{{ promedio | currency:'MXN':'symbol':'1.2-2' }}</span>
        </div>
      </div>

      <div class="card">
        <div *ngIf="loading" class="loading-state">
          <span class="spinner"></span> Cargando ventas...
        </div>

        <div *ngIf="!loading && ventas.length === 0" class="empty-state">
          No hay ventas registradas. ¡Crea la primera!
        </div>

        <table *ngIf="!loading && ventas.length > 0" class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let v of ventas">
              <td class="muted">#{{ v.id }}</td>
              <td><strong>{{ v.cliente?.nombre ?? 'Cliente #' + v.idCliente }}</strong></td>
              <td><span class="badge-amount">{{ v.total | currency:'MXN':'symbol':'1.2-2' }}</span></td>
              <td>{{ v.fechaVenta ? (v.fechaVenta | date:'dd/MM/yyyy') : '—' }}</td>
              <td class="actions">
                <button class="btn-sm btn-edit" (click)="editar(v.id!)">Editar</button>
                <button class="btn-sm btn-danger" (click)="eliminar(v.id!)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1100px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
    .page-header h1 { font-size: 1.5rem; font-weight: 600; margin: 0 0 4px; color: #111; }
    .subtitle { font-size: 0.875rem; color: #6b7280; margin: 0; }
    .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 1.5rem; }
    .stat-card { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1rem 1.25rem; display: flex; flex-direction: column; gap: 4px; }
    .stat-label { font-size: 0.78rem; font-weight: 600; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-value { font-size: 1.25rem; font-weight: 600; color: #111; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .data-table th { background: #f9fafb; color: #6b7280; font-weight: 600; text-align: left; padding: 12px 16px; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.04em; }
    .data-table td { padding: 12px 16px; border-bottom: 1px solid #f3f4f6; color: #374151; }
    .data-table tr:last-child td { border-bottom: none; }
    .data-table tr:hover td { background: #f9fafb; }
    .muted { color: #9ca3af !important; }
    .badge-amount { background: #ecfdf5; color: #059669; font-weight: 600; padding: 3px 10px; border-radius: 6px; font-size: 0.85rem; }
    .actions { display: flex; gap: 6px; }
    .btn-primary { background: #4f46e5; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
    .btn-primary:hover { background: #4338ca; }
    .btn-sm { padding: 5px 12px; border-radius: 6px; font-size: 0.8rem; font-weight: 500; cursor: pointer; border: 1px solid transparent; }
    .btn-edit { background: #eff6ff; color: #2563eb; border-color: #bfdbfe; }
    .btn-edit:hover { background: #dbeafe; }
    .btn-danger { background: #fef2f2; color: #dc2626; border-color: #fecaca; }
    .btn-danger:hover { background: #fee2e2; }
    .loading-state, .empty-state { padding: 3rem; text-align: center; color: #6b7280; font-size: 0.9rem; }
    .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid #e5e7eb; border-top-color: #4f46e5; border-radius: 50%; animation: spin 0.6s linear infinite; vertical-align: middle; margin-right: 6px; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class VentaListComponent implements OnInit {
  ventas: Venta[] = [];
  loading = true;

  get totalIngresos() { return this.ventas.reduce((s, v) => s + v.total, 0); }
  get promedio() { return this.ventas.length ? this.totalIngresos / this.ventas.length : 0; }

  constructor(
    private svc: VentaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.svc.getAll().subscribe({
      next: (data) => { this.ventas = data; this.loading = false; },
      error: () => { this.loading = false; alert('Error al cargar ventas. Verifica que la API esté corriendo.'); }
    });
  }

  nueva() { this.router.navigate(['/ventas/nueva']); }
  editar(id: number) { this.router.navigate(['/ventas/editar', id]); }

  eliminar(id: number) {
    if (!confirm('¿Eliminar esta venta? Esta acción no se puede deshacer.')) return;
    this.svc.delete(id).subscribe({
      next: () => { this.ventas = this.ventas.filter(v => v.id !== id); },
      error: () => alert('Error al eliminar la venta.')
    });
  }
}
