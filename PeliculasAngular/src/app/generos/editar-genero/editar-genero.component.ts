import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { FormularioGeneroComponent } from '../formulario-genero/formulario-genero.component';
import { GenerosService } from '../generos.service';
import { CommonModule } from '@angular/common';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";
import { EditarEntidadComponent } from "../../compartidos/componentes/editar-entidad/editar-entidad.component";
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';

@Component
({
      selector: 'app-editar-genero',
      imports: [CommonModule, EditarEntidadComponent],
      templateUrl: './editar-genero.component.html',
      styleUrl: './editar-genero.component.css',
      viewProviders:
          [
               { provide: SERVICIO_CRUD_TOKEN, useClass: GenerosService }
          ]
})

export class EditarGeneroComponent {

   @Input({transform:numberAttribute})
   id!: number; 



   formularioGeneros = FormularioGeneroComponent;
   titulo = "Editar Genero";
   rutaIndice= "/generos/indice-generos";
   
}
