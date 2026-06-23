import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Clientes</h1>
          <p class="subtitle">Gestión de clientes registrados</p>
        </div>
        <button class="btn-primary" (click)="nuevo()">+ Nuevo Cliente</button>
      </div>

      <div class="card">
        <div *ngIf="loading" class="loading-state">
          <span class="spinner"></span> Cargando clientes...
        </div>

        <div *ngIf="!loading && clientes.length === 0" class="empty-state">
          No hay clientes registrados. ¡Crea el primero!
        </div>

        <table *ngIf="!loading && clientes.length > 0" class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of clientes; let i = index">
              <td class="muted">{{ i + 1 }}</td>
              <td><strong>{{ c.nombre }}</strong></td>
              <td>{{ c.telefono }}</td>
              <td>{{ c.correo }}</td>
              <td>{{ c.direccion || '—' }}</td>
              <td class="actions">
                <button class="btn-sm btn-edit" (click)="editar(c.id!)">Editar</button>
                <button class="btn-sm btn-danger" (click)="eliminar(c.id!, c.nombre)">Eliminar</button>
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
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .data-table th { background: #f9fafb; color: #6b7280; font-weight: 600; text-align: left; padding: 12px 16px; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.04em; }
    .data-table td { padding: 12px 16px; border-bottom: 1px solid #f3f4f6; color: #374151; }
    .data-table tr:last-child td { border-bottom: none; }
    .data-table tr:hover td { background: #f9fafb; }
    .muted { color: #9ca3af !important; }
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
export class ClienteListComponent implements OnInit {
  clientes: Cliente[] = [];
  loading = true;

  constructor(
    private svc: ClienteService,
    private router: Router
  ) {}

  ngOnInit() {
    this.svc.getAll().subscribe({
      next: (data) => { this.clientes = data; this.loading = false; },
      error: () => { this.loading = false; alert('Error al cargar clientes. Verifica que la API esté corriendo.'); }
    });
  }

  nuevo() { this.router.navigate(['/clientes/nuevo']); }
  editar(id: number) { this.router.navigate(['/clientes/editar', id]); }

  eliminar(id: number, nombre: string) {
    if (!confirm(`¿Eliminar al cliente "${nombre}"? Esta acción no se puede deshacer.`)) return;
    this.svc.delete(id).subscribe({
      next: () => { this.clientes = this.clientes.filter(c => c.id !== id); },
      error: () => alert('Error al eliminar el cliente.')
    });
  }
}
