import { Categoria } from './categoria.model';

export interface Producto {
  productoId: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  categoriaId: number;
  categoria?: Categoria;
}
