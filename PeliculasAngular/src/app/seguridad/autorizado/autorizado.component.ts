import { Component, inject, Inject, Input } from '@angular/core';
import { SeguridadService } from '../seguridad-service';


@Component({
  selector: 'app-autorizado-component',
  imports: [],
  templateUrl: './autorizado.component.html',
  styleUrl: './autorizado.component.css',
})

export class AutorizadoComponent {

seguridadService = inject(SeguridadService);

@Input()
rol?:string;

mensaje!: string;

   estaAutorizado():boolean
   {
    
    if (this.seguridadService.estaLogueado())
    {
        //Si tiene rol valida el rol
         if(this.rol)
         return this.seguridadService.obtenerRol() === this.rol;

         //Si no tiene rol permie ya que es de accesos libre.
         return true;

    }else
    {
         return false;
    }
  }

}
