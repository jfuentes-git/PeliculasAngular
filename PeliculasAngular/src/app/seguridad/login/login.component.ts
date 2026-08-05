import { Component, inject } from '@angular/core';
import { SeguridadService } from '../seguridad-service';
import { Router } from '@angular/router';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { CredencialesUsuarioDTO } from '../seguridad';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { FormularioAutenticacionComponent } from "../formulario-autenticacion/formulario-autenticacion.component";
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";

@Component({
  selector: 'app-login',
  imports: [FormularioAutenticacionComponent, MostrarErroresComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

seguridadService = inject(SeguridadService);
router = inject(Router);
errores: ErroresRespuestaAPI[] = [];


loguear(credenciales:CredencialesUsuarioDTO){
  this.seguridadService.login(credenciales).subscribe
    ({

       next:() =>
    {
      this.router.navigate(["/"]);
    },
     error:(error)=>{

         const errores = extraerErrores(error);  
         this.errores = errores;
    }


  })

}

} 
