import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private url = '/api/Productos';
  constructor(private http: HttpClient) { }
  getAll(): Observable<Producto[]> { return this.http.get<Producto[]>(this.url); }
  getById(id: number): Observable<Producto> { return this.http.get<Producto>(this.url + '/' + id); }
  create(data: any): Observable<Producto> { return this.http.post<Producto>(this.url, data); }
  update(id: number, data: any): Observable<void> { return this.http.put<void>(this.url + '/' + id, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(this.url + '/' + id); }
}
