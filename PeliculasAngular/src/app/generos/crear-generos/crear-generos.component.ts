import { Component ,inject, OnInit} from '@angular/core';
import { FormularioGeneroComponent } from "../formulario-genero/formulario-genero.component";
import { GenerosService } from '../generos.service';
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';
import { CrearEntidadComponent } from "../../compartidos/componentes/crear-entidad/crear-entidad.component";


@Component({
  selector: 'app-crear-generos',
  standalone: true,
  imports: [CrearEntidadComponent],
  templateUrl: './crear-generos.component.html',
  styleUrl: './crear-generos.component.css',
    viewProviders:
    [
         { provide: SERVICIO_CRUD_TOKEN, useClass: GenerosService }
    ]
})

export class CrearGenerosComponent 
{

formularioGeneros = FormularioGeneroComponent;
titulo = "Crear Genero";
rutaIndice= "/generos/indice-generos";

}