# Integrante 3 — CRUD Clientes y Ventas

Módulo Angular con CRUD completo de Clientes y Ventas.

## Archivos entregados

```
src/app/
├── models/
│   └── index.ts                          ← Interfaces Cliente, Venta, ApiResponse
├── services/
│   ├── cliente.service.ts                ← GET, POST, PUT, DELETE /api/clientes
│   └── venta.service.ts                  ← GET, POST, PUT, DELETE /api/ventas
├── guards/
│   └── auth.guard.ts                     ← Stub temporal (Integrante 2 reemplaza)
├── clientes/
│   ├── cliente-list/
│   │   └── cliente-list.component.ts     ← Tabla con editar/eliminar
│   └── cliente-form/
│       └── cliente-form.component.ts     ← Formulario reactivo crear/editar
├── ventas/
│   ├── venta-list/
│   │   └── venta-list.component.ts       ← Tabla + tarjetas de resumen
│   └── venta-form/
│       └── venta-form.component.ts       ← Formulario reactivo con select de clientes
├── app.routes.ts                         ← Rutas con lazy loading + authGuard
├── app.config.ts                         ← provideRouter + provideHttpClient
└── app.component.ts                      ← Sidebar de navegación
```

## Cómo correr

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
ng serve

# 3. Abrir en el navegador
# http://localhost:4200
```

## Coordinar con Integrante 1 (Backend)

Antes de integrar, pedir al Integrante 1 la URL de su API y actualizar en:

- `src/app/services/cliente.service.ts` → `private url = 'http://localhost:5000/api/clientes'`
- `src/app/services/venta.service.ts`   → `private url = 'http://localhost:5000/api/ventas'`

## Coordinar con Integrante 2 (Auth)

1. Reemplazar `src/app/guards/auth.guard.ts` con el guard real del Integrante 2.
2. En `src/app/app.config.ts`, descomentar el interceptor HTTP cuando esté listo.

## Rutas disponibles

| Ruta                    | Descripción                      |
|-------------------------|----------------------------------|
| `/clientes`             | Lista de clientes                |
| `/clientes/nuevo`       | Formulario crear cliente         |
| `/clientes/editar/:id`  | Formulario editar cliente        |
| `/ventas`               | Lista de ventas con resumen      |
| `/ventas/nueva`         | Formulario crear venta           |
| `/ventas/editar/:id`    | Formulario editar venta          |

## Validaciones implementadas

**Clientes:**
- Nombre: requerido, mínimo 2 caracteres
- Teléfono: requerido, exactamente 10 dígitos
- Correo: requerido, formato email válido
- Dirección: opcional
- Latitud/Longitud: opcionales (para el mapa del Integrante 4)

**Ventas:**
- Cliente: requerido (select dinámico cargado desde API)
- Total: requerido, mayor a 0
