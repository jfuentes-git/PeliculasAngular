import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { FormularioCinesComponent } from "../formulario-cines/formulario-cines.component";
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';
import { CinesService } from '../cines.service';
import { CrearEntidadComponent } from "../../compartidos/componentes/crear-entidad/crear-entidad.component";


@Component({
  selector: 'app-crear-cine',
  standalone: true,
  imports: [MatButtonModule, CrearEntidadComponent],
  templateUrl: './crear-cine.component.html',
  styleUrl: './crear-cine.component.css',
    viewProviders:
      [
           { provide: SERVICIO_CRUD_TOKEN, useClass: CinesService }
      ]
 
})
export class CrearCineComponent {

  router = inject(Router);

  formularioCines = FormularioCinesComponent;
  titulo = "Crear Cine";
  rutaIndice= "/cines/indice-cines";

}
