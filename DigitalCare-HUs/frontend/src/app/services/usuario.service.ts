import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/usuarios`;

  registrar(data: any): Observable<any> {
    return this.http.post(`${this.url}/registro`, data);
  }

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }
}
