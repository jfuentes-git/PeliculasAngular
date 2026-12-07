import { CanActivateFn, Router } from '@angular/router';
import { SeguridadService } from '../../seguridad/seguridad-service';
import { inject } from '@angular/core';

export const esAdminGuard: CanActivateFn = (route, state) => {


const serviceSeguridad = inject(SeguridadService);
const router = inject(Router);


if(serviceSeguridad.estaLogueado() && serviceSeguridad.obtenerRol() === 'admin'){
  return true;
}

  router.navigate(['/login']);
  return false;


};
