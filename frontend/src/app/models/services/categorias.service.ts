import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria.model';

@Injectable({ providedIn: 'root' })
export class CategoriasService {
  private url = '/api/Categorias';
  constructor(private http: HttpClient) { }
  getAll(): Observable<Categoria[]> { return this.http.get<Categoria[]>(this.url); }
  getById(id: number): Observable<Categoria> { return this.http.get<Categoria>(this.url + '/' + id); }
  create(data: any): Observable<Categoria> { return this.http.post<Categoria>(this.url, data); }
  update(id: number, data: any): Observable<void> { return this.http.put<void>(this.url + '/' + id, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(this.url + '/' + id); }
}
