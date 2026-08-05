import { Component, inject } from '@angular/core';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { Router } from '@angular/router';
import { SeguridadService } from '../seguridad-service';
import { CredencialesUsuarioDTO } from '../seguridad';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { FormularioAutenticacionComponent } from "../formulario-autenticacion/formulario-autenticacion.component";

@Component({
  selector: 'app-registro',
  imports: [MostrarErroresComponent, FormularioAutenticacionComponent],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css',
})
export class RegistroComponent {

seguridadService = inject(SeguridadService);
router = inject(Router);
errores: ErroresRespuestaAPI[] = [];

  
  registrar(credenciales:CredencialesUsuarioDTO){
    this.seguridadService.registrar(credenciales).subscribe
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
