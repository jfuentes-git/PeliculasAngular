import { Component, inject} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { IndiceEntidadComponent } from "../../compartidos/componentes/indice-entidad/indice-entidad.component";
import { GenerosService } from '../generos.service';
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';
 
@Component
({
  selector: 'app-indice-generos',
  standalone :true,
  imports: [MatButtonModule,MatTableModule,DragDropModule,IndiceEntidadComponent],
  templateUrl: './indice-generos.component.html',
  styleUrl: './indice-generos.component.css',
  providers: 
  [
       { provide: SERVICIO_CRUD_TOKEN, useClass: GenerosService }
  ]
})

export class IndiceGenerosComponent {

   titulo="Indice de Géneros"
   rutaCrear="/generos/crear-generos"
   rutaEditar="/generos/editar"
   
   columnasAMostrar = ['id','nombre','acciones'];

}



