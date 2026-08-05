import { Component} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FormularioActoresComponent } from "../formulario-actores/formulario-actores.component";
import { ActoresService } from '../actores.service';
import { CrearEntidadComponent } from "../../compartidos/componentes/crear-entidad/crear-entidad.component";
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';

@Component
({
  selector: 'app-crear-actor',
  standalone: true,
  imports: [MatButtonModule, CrearEntidadComponent],
  templateUrl: './crear-actor.component.html',
  styleUrl: './crear-actor.component.css',
     viewProviders:
      [
           { provide: SERVICIO_CRUD_TOKEN, useClass: ActoresService }
      ]
  
})
export class CrearActorComponent {

  formularioActores = FormularioActoresComponent;
  titulo = "Crear Actor";
  rutaIndice= "/actores/indice-actores";

}
