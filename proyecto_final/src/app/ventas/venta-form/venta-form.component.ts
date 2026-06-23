import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentaService } from '../../services/venta.service';
import { ClienteService } from '../../services/cliente.service';
import { Cliente, Venta } from '../../models';

@Component({
  selector: 'app-venta-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <a routerLink="/ventas" class="back-link">← Volver a Ventas</a>
          <h1>{{ esEdicion ? 'Editar Venta' : 'Nueva Venta' }}</h1>
        </div>
      </div>

      <div class="card">
        <form [formGroup]="form" (ngSubmit)="guardar()">
          <!-- Campo oculto para el ID de la venta (solo se usa en edición) -->
          <input type="hidden" formControlName="id">

          <div class="form-group">
            <label for="idCliente">Cliente <span class="req">*</span></label>
            <select id="idCliente" formControlName="idCliente" [class.invalid]="touched('idCliente')">
              <option [ngValue]="null">— Seleccionar cliente —</option>
              <option *ngFor="let c of clientes" [ngValue]="c.id">{{ c.nombre }} — {{ c.correo }}</option>
            </select>
            <span class="error" *ngIf="touched('idCliente')">Debes seleccionar un cliente</span>
            <span class="hint" *ngIf="clientes.length === 0 && !cargandoClientes">
              ⚠ No hay clientes disponibles. <a routerLink="/clientes/nuevo">Crea uno primero</a>.
            </span>
          </div>

          <div class="form-group">
            <label for="total">Total de la venta <span class="req">*</span></label>
            <div class="input-prefix-wrap">
              <span class="input-prefix">$</span>
              <input id="total" formControlName="total" type="number" min="0.01" step="0.01" placeholder="0.00" [class.invalid]="touched('total')" />
            </div>
            <span class="error" *ngIf="touched('total') && f['total'].errors?.['required']">El total es requerido</span>
            <span class="error" *ngIf="touched('total') && f['total'].errors?.['min']">El total debe ser mayor a 0</span>
          </div>

          <!-- Vista previa del cliente seleccionado -->
          <div class="cliente-preview" *ngIf="clienteSeleccionado">
            <div class="preview-title">Cliente seleccionado</div>
            <div class="preview-row"><span>Nombre:</span> <strong>{{ clienteSeleccionado.nombre }}</strong></div>
            <div class="preview-row"><span>Teléfono:</span> {{ clienteSeleccionado.telefono }}</div>
            <div class="preview-row"><span>Correo:</span> {{ clienteSeleccionado.correo }}</div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="cancelar()">Cancelar</button>
            <button type="submit" class="btn-primary" [disabled]="form.invalid || guardando">
              <span *ngIf="guardando" class="spinner"></span>
              {{ guardando ? 'Guardando...' : (esEdicion ? 'Actualizar Venta' : 'Registrar Venta') }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 600px; margin: 0 auto; }
    .page-header { margin-bottom: 1.5rem; }
    .back-link { font-size: 0.85rem; color: #6b7280; text-decoration: none; display: block; margin-bottom: 6px; }
    .back-link:hover { color: #4f46e5; }
    .page-header h1 { font-size: 1.5rem; font-weight: 600; margin: 0; color: #111; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 2rem; }
    .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 1.25rem; }
    label { font-size: 0.875rem; font-weight: 500; color: #374151; }
    .req { color: #dc2626; }
    input, select { padding: 9px 12px; border: 1px solid #d1d5db; border-radius: 7px; font-size: 0.9rem; color: #111; outline: none; transition: border-color 0.15s; width: 100%; background: #fff; }
    input:focus, select:focus { border-color: #4f46e5; box-shadow: 0 0 0 3px rgba(79,70,229,0.1); }
    input.invalid, select.invalid { border-color: #dc2626; }
    .input-prefix-wrap { position: relative; display: flex; align-items: center; }
    .input-prefix { position: absolute; left: 12px; color: #6b7280; font-size: 0.9rem; pointer-events: none; }
    .input-prefix-wrap input { padding-left: 26px; }
    .error { font-size: 0.78rem; color: #dc2626; }
    .hint { font-size: 0.78rem; color: #d97706; }
    .hint a { color: #4f46e5; }
    .cliente-preview { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 1rem; margin-bottom: 1.25rem; }
    .preview-title { font-size: 0.78rem; font-weight: 600; color: #15803d; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
    .preview-row { font-size: 0.85rem; color: #374151; display: flex; gap: 8px; margin-bottom: 2px; }
    .preview-row span { color: #6b7280; min-width: 70px; }
    .form-actions { display: flex; justify-content: flex-end; gap: 10px; padding-top: 1.5rem; border-top: 1px solid #f3f4f6; margin-top: 0.5rem; }
    .btn-primary { background: #4f46e5; color: #fff; border: none; padding: 10px 24px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 6px; }
    .btn-primary:hover:not(:disabled) { background: #4338ca; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: #fff; color: #374151; border: 1px solid #d1d5db; padding: 10px 24px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
    .btn-secondary:hover { background: #f9fafb; }
    .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.6s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class VentaFormComponent implements OnInit {
  esEdicion = false;
  ventaId?: number;
  clientes: Cliente[] = [];
  cargandoClientes = true;
  guardando = false;

  form = this.fb.group({
    id: [null as number | null],
    idCliente: [null as number | null, Validators.required],
    total: [null as number | null, [Validators.required, Validators.min(0.01)]],
  });

  get f() { return this.form.controls; }
  touched(ctrl: string) { return this.f[ctrl as keyof typeof this.f].touched && this.f[ctrl as keyof typeof this.f].invalid; }

  get clienteSeleccionado(): Cliente | undefined {
    const id = this.form.get('idCliente')?.value;
    return id ? this.clientes.find(c => c.id === id) : undefined;
  }

  constructor(
    private fb: FormBuilder,
    private svc: VentaService,
    private cSvc: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.cSvc.getAll().subscribe({
      next: (cs) => { this.clientes = cs; this.cargandoClientes = false; },
      error: () => { this.cargandoClientes = false; }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.esEdicion = true;
      this.ventaId = +id;
      this.svc.getById(this.ventaId).subscribe({
        next: (v) => {
          this.form.patchValue({
            id: v.id,
            idCliente: v.idCliente,
            total: v.total
          });
        },
        error: () => { alert('No se encontró la venta.'); this.router.navigate(['/ventas']); }
      });
    }
  }

  guardar() {
    if (this.form.invalid) { 
      this.form.markAllAsTouched(); 
      return; 
    }
    
    this.guardando = true;
    
    // Obtener los valores del formulario
    const idClienteValue = this.form.get('idCliente')?.value;
    const totalValue = this.form.get('total')?.value;
    
    // Construir el objeto Venta completo según tu API
    const ventaData: Venta = {
      idCliente: Number(idClienteValue),
      total: Number(totalValue),
    };
    
    // Si es edición, incluir el id de la venta
    if (this.esEdicion && this.ventaId) {
      ventaData.id = this.ventaId;
    }
    
    console.log('Datos a enviar:', JSON.stringify(ventaData, null, 2));
    
    const op = this.esEdicion
      ? this.svc.update(ventaData)
      : this.svc.create(ventaData);

    op.subscribe({
      next: (response) => {
        console.log('Respuesta:', response);
        this.router.navigate(['/ventas']);
      },
      error: (error) => { 
        this.guardando = false; 
        console.error('Error detallado:', error);
        alert('Error al guardar la venta. Revisa la consola para más detalles.');
      }
    });
  }

  cancelar() { 
    this.router.navigate(['/ventas']); 
  }
}