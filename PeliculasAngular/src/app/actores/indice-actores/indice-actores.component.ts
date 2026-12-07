import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { ListadoGenericoComponent } from "../../compartidos/componentes/listado-generico/listado-generico.component";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTable, MatHeaderCell, MatHeaderCellDef, MatTableModule } from '@angular/material/table';
import { SwalDirective } from '@sweetalert2/ngx-sweetalert2';
import { ActorEdicionDTO } from '../actores';
import { ActoresService } from '../actores.service';
import { PaginacionDTO } from '../../compartidos/modelos/PaginacionDTO';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { CommonModule } from '@angular/common';
import { IndiceEntidadComponent } from "../../compartidos/componentes/indice-entidad/indice-entidad.component";
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';

@Component({
  selector: 'app-indice-actores',
  standalone: true,
  imports: [MatButtonModule, CommonModule, IndiceEntidadComponent],
  templateUrl: './indice-actores.component.html',
  styleUrl: './indice-actores.component.css',
    providers: 
    [
         { provide: SERVICIO_CRUD_TOKEN, useClass: ActoresService }
    ]
})
export class IndiceActoresComponent implements OnInit {
ngOnInit(): void {
}

   titulo="Indice de Actores"
   rutaCrear="/actores/crear-actor"
   rutaEditar="/actores/editar"


   columnasAMostrar = ['id','nombre', 'fechaNacimiento' ,'acciones'];

  }

