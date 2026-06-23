import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <a routerLink="/clientes" class="back-link">← Volver a Clientes</a>
          <h1>{{ esEdicion ? 'Editar Cliente' : 'Nuevo Cliente' }}</h1>
        </div>
      </div>

      <div class="card">
        <form [formGroup]="form" (ngSubmit)="guardar()">
          <!-- Campo oculto para el ID -->
          <input type="hidden" formControlName="id">

          <div class="form-row">
            <div class="form-group">
              <label for="nombre">Nombre completo <span class="req">*</span></label>
              <input id="nombre" formControlName="nombre" placeholder="Ej: Juan Pérez" [class.invalid]="touched('nombre')" />
              <span class="error" *ngIf="touched('nombre') && f['nombre'].errors?.['required']">El nombre es requerido</span>
              <span class="error" *ngIf="touched('nombre') && f['nombre'].errors?.['minlength']">Mínimo 2 caracteres</span>
            </div>

            <div class="form-group">
              <label for="telefono">Teléfono <span class="req">*</span></label>
              <input id="telefono" formControlName="telefono" placeholder="10 dígitos" maxlength="10" [class.invalid]="touched('telefono')" />
              <span class="error" *ngIf="touched('telefono') && f['telefono'].errors?.['required']">El teléfono es requerido</span>
              <span class="error" *ngIf="touched('telefono') && f['telefono'].errors?.['pattern']">Debe tener exactamente 10 dígitos</span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="correo">Correo electrónico <span class="req">*</span></label>
              <input id="correo" formControlName="correo" type="email" placeholder="ejemplo@correo.com" [class.invalid]="touched('correo')" />
              <span class="error" *ngIf="touched('correo') && f['correo'].errors?.['required']">El correo es requerido</span>
              <span class="error" *ngIf="touched('correo') && f['correo'].errors?.['email']">Ingresa un correo válido</span>
            </div>

            <div class="form-group">
              <label for="direccion">Dirección</label>
              <input id="direccion" formControlName="direccion" placeholder="Calle, Colonia, Ciudad" />
            </div>
          </div>

          <div class="form-section-title">Ubicación (opcional — para el mapa del Integrante 4)</div>
          <div class="form-row">
            <div class="form-group">
              <label for="latitud">Latitud</label>
              <input id="latitud" formControlName="latitud" type="number" step="any" placeholder="Ej: 25.6866" />
            </div>
            <div class="form-group">
              <label for="longitud">Longitud</label>
              <input id="longitud" formControlName="longitud" type="number" step="any" placeholder="Ej: -100.3161" />
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="cancelar()">Cancelar</button>
            <button type="submit" class="btn-primary" [disabled]="form.invalid || guardando">
              <span *ngIf="guardando" class="spinner"></span>
              {{ guardando ? 'Guardando...' : (esEdicion ? 'Actualizar Cliente' : 'Crear Cliente') }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 800px; margin: 0 auto; }
    .page-header { margin-bottom: 1.5rem; }
    .back-link { font-size: 0.85rem; color: #6b7280; text-decoration: none; display: block; margin-bottom: 6px; }
    .back-link:hover { color: #4f46e5; }
    .page-header h1 { font-size: 1.5rem; font-weight: 600; margin: 0; color: #111; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 2rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    label { font-size: 0.875rem; font-weight: 500; color: #374151; }
    .req { color: #dc2626; }
    input { padding: 9px 12px; border: 1px solid #d1d5db; border-radius: 7px; font-size: 0.9rem; color: #111; outline: none; transition: border-color 0.15s; }
    input:focus { border-color: #4f46e5; box-shadow: 0 0 0 3px rgba(79,70,229,0.1); }
    input.invalid { border-color: #dc2626; }
    .error { font-size: 0.78rem; color: #dc2626; }
    .form-section-title { font-size: 0.78rem; font-weight: 600; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 1rem; padding-top: 0.5rem; border-top: 1px solid #f3f4f6; }
    .form-actions { display: flex; justify-content: flex-end; gap: 10px; padding-top: 1.5rem; border-top: 1px solid #f3f4f6; margin-top: 0.5rem; }
    .btn-primary { background: #4f46e5; color: #fff; border: none; padding: 10px 24px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 6px; }
    .btn-primary:hover:not(:disabled) { background: #4338ca; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: #fff; color: #374151; border: 1px solid #d1d5db; padding: 10px 24px; border-radius: 8px; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
    .btn-secondary:hover { background: #f9fafb; }
    .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.6s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }
  `]
})
export class ClienteFormComponent implements OnInit {
  esEdicion = false;
  clienteId?: number;
  guardando = false;

  form = this.fb.group({
    id: [null as number | null],
    nombre:   ['', [Validators.required, Validators.minLength(2)]],
    telefono: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    correo:   ['', [Validators.required, Validators.email]],
    direccion: [''],
    latitud:  [null as number | null],
    longitud: [null as number | null],
  });

  get f() { return this.form.controls; }
  touched(ctrl: string) { return this.f[ctrl as keyof typeof this.f].touched && this.f[ctrl as keyof typeof this.f].invalid; }

  constructor(
    private fb: FormBuilder,
    private svc: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.esEdicion = true;
      this.clienteId = +id;
      this.svc.getById(this.clienteId).subscribe({
        next: (c) => {
          this.form.patchValue({
            id: c.id,
            nombre: c.nombre,
            telefono: c.telefono,
            correo: c.correo,
            direccion: c.direccion,
            latitud: c.latitud || null,
            longitud: c.longitud || null
          });
        },
        error: () => { alert('No se encontró el cliente.'); this.router.navigate(['/clientes']); }
      });
    }
  }

  guardar() {
    if (this.form.invalid) { 
      this.form.markAllAsTouched(); 
      return; 
    }
    
    this.guardando = true;
    
    // Limpiar los datos para enviar solo los que necesitas
    const formValue = this.form.value;
    const data: any = {
      nombre: formValue.nombre,
      telefono: formValue.telefono,
      correo: formValue.correo,
      direccion: formValue.direccion || '',
      latitud: formValue.latitud || null,
      longitud: formValue.longitud || null
    };
    
    // Si es edición, incluir el id
    if (this.esEdicion && this.clienteId) {
      data.id = this.clienteId;
    }
    
    const op = this.esEdicion
      ? this.svc.update(this.clienteId!, data)
      : this.svc.create(data);

    op.subscribe({
      next: () => {
        this.router.navigate(['/clientes']);
      },
      error: (error) => { 
        this.guardando = false; 
        console.error('Error:', error);
        alert('Error al guardar el cliente.'); 
      }
    });
  }

  cancelar() { 
    this.router.navigate(['/clientes']); 
  }
}

export interface Cliente {
  id?: number;
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  latitud?: number | null;
  longitud?: number | null;
}