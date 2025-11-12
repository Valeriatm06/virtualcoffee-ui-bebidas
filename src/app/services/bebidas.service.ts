import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bebida } from '../models/bebida'; 

@Injectable({
  providedIn: 'root'
})
export class BebidasService {

  private apiUrl = 'http://localhost:8000/menu/';

  constructor(private http: HttpClient) { }

  getMenu(): Observable<Bebida[]> {
    return this.http.get<Bebida[]>(this.apiUrl);
  }

  createBebida(bebida: Bebida): Observable<Bebida> {
    return this.http.post<Bebida>(this.apiUrl, bebida);
  }
}