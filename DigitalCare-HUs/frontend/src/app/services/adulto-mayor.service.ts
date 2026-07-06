import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AdultoMayorService {
  private http = inject(HttpClient);
  private url = `${environment.apiURL}/adultos-mayores`;

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  registrar(data: any): Observable<any> {
    return this.http.post(this.url, data);
  }

  actualizar(id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/${id}`, data);
  }
}
