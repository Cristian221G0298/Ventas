export interface Cliente {
  id?: number;
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  latitud?: number;
  longitud?: number;
}

export interface Venta {
  id?: number;
  idCliente: number;
  total: number;
  fechaVenta?: string;
  cliente?: Cliente;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
