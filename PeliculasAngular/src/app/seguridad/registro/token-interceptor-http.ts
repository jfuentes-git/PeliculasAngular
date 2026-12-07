import { HttpErrorResponse, HttpHandlerFn ,HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { SeguridadService } from "../seguridad-service";
import { inject, Inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import Swal from "sweetalert2";

export const authInterceptor : HttpInterceptorFn = (req,next)=>{

  const seguridadService = inject(SeguridadService);
  const token = seguridadService.obtenerToken();

  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authReq).pipe
    (
      catchError((error:HttpErrorResponse) => {
        if (error.status === 403) {
            Swal.fire('Error',"No estas autorizado para acceder a este recurso",'error');
        }

          if (error.status === 401) {
            Swal.fire('Error',"El usaurio no esta autenticado.",'error');
        }

            return throwError(() => error);
     })
    );
  }

  // SIN TOKEN → solo deja pasar la request
  return next(req);
}