import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { ActorCreacionDTO, ActorEdicionDTO } from '../actores';
import { Router } from '@angular/router';
import { FormularioActoresComponent } from '../formulario-actores/formulario-actores.component';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { ActoresService } from '../../actores/actores.service';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { EditarEntidadComponent } from "../../compartidos/componentes/editar-entidad/editar-entidad.component";
import { FormularioGeneroComponent } from '../../generos/formulario-genero/formulario-genero.component';
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';

@Component({
  selector: 'app-editar-actor',
  imports: [EditarEntidadComponent],
  templateUrl: './editar-actor.component.html',
  styleUrl: './editar-actor.component.css',
  viewProviders:
            [
                 { provide: SERVICIO_CRUD_TOKEN, useClass: ActoresService }
            ]
})

  export class EditarActorComponent implements OnInit  {
  ngOnInit(): void 
  {     

  }

  @Input({transform:numberAttribute})
  id!: number; 

  formularioActores = FormularioActoresComponent;

  titulo = "Editar Actor";
  rutaIndice= "/actores/indice-actores";
  
}

