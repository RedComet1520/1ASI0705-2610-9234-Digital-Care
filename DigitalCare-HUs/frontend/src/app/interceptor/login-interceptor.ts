import { HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, EMPTY, throwError } from 'rxjs';

/*
Este interceptor añade el token de autorización a las peticiones.
Se registra en app.config.ts como parámetro de provideHttpClient:
provideHttpClient(withInterceptors([loginInterceptor]))
 */
export const loginInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  let authReq = req;

  // Clona la solicitud y añade el encabezado de autorización
  if (token) {
    authReq = req.clone({
      headers: req.headers.set('Authorization', 'Bearer ' + token)
    });
  }

  return next(authReq).pipe(
    catchError(error => {
      // 401: token ausente o expirado -> la sesión caducó
      if (error.status === HttpStatusCode.Unauthorized) {
        alert('Tu sesión expiró. Inicia sesión nuevamente.');
        localStorage.removeItem('token');
        localStorage.removeItem('rol');
        router.navigate(['/login']);
        return EMPTY;
      }
      // 403: autenticado pero sin permiso para esa acción
      if (error.status === HttpStatusCode.Forbidden) {
        alert('No tienes permisos para realizar esta acción.');
        return EMPTY;
      }
      return throwError(() => error);
    })
  );
};
