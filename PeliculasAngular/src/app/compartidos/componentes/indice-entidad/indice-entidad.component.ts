import { I } from '@angular/cdk/keycodes';
import { Component, inject, Input, OnInit, ViewChild } from '@angular/core';
import { MostrarErroresComponent } from "../mostrar-errores/mostrar-errores.component";
import { ErroresRespuestaAPI } from '../../funciones/Errores';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTable, MatHeaderCell, MatHeaderCellDef, MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { SwalDirective } from '@sweetalert2/ngx-sweetalert2';
import { ListadoGenericoComponent } from '../listado-generico/listado-generico.component';
import { PaginacionDTO } from '../../modelos/PaginacionDTO';
import { HttpResponse } from '@angular/common/http';
import { extraerErrores } from '../../funciones/extraerErrores';
import Swal from 'sweetalert2';
import { IServicioCRUD } from '../../interfaces/IServicioCRUD';
import { MatButtonModule } from '@angular/material/button';
import { SERVICIO_CRUD_TOKEN } from '../../proveedores/proveedores';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-indice-entidad',
  imports: [MostrarErroresComponent, RouterLink, MatTable, MatHeaderCell, MatHeaderCellDef, MatTableModule, DragDropModule,
            ListadoGenericoComponent, MatPaginatorModule, MostrarErroresComponent,SwalDirective,MatButtonModule,CommonModule],
  templateUrl: './indice-entidad.component.html',
  styleUrl: './indice-entidad.component.css',
})


//TDTO: Tipo de dato que se muestra en el listado, TCreacion: Tipo de dato que se utiliza para crear o actualizar la entidad.

export class IndiceEntidadComponent<TDTO, TCreacionDTO> implements OnInit {
ngOnInit(): void
{
  this.cargarRegistros();
}

    @Input({required: true}) titulo!:string
    
    @Input({required: true}) rutaCrear!:string

    @Input({required: true}) rutaEditar!:string

    @Input({required: true}) nombreBoton!:string

    @Input({required:true})
    columnasAMostrar!: string[];

    servicioCRUD = inject(SERVICIO_CRUD_TOKEN) as IServicioCRUD<TDTO, TCreacionDTO>;

    entidad: TDTO[] = [];

    Paginacion: PaginacionDTO = { Pagina: 1, RecorsPorPagina: 5 };
    cantidadTotalRegistros!: number;

    errores: ErroresRespuestaAPI[] = [];

    @ViewChild(MatTable) table!: MatTable<TDTO[]>
    @ViewChild(MatPaginator) paginator!: MatPaginator;  


cargarRegistros(){

    this.servicioCRUD.obtenerPaginado(this.Paginacion).subscribe((respuesta : HttpResponse<TDTO[]>) => 
    {  
               this.entidad = respuesta.body as TDTO[];
               const cabecera = respuesta.headers.get("cantidad-total-registros") as string
               this.cantidadTotalRegistros = parseInt(cabecera,10);                           
               // console.log(JSON.stringify(respuesta.body!));    
    });  
}

actualizarPaginacion(datos: PageEvent){
     
     this.Paginacion = {Pagina: datos.pageIndex + 1, RecorsPorPagina: datos.pageSize };
     this.cargarRegistros();

}

borrar(id:number){ 
      this.servicioCRUD.borrar(id).subscribe
    ({
                  next: () =>
                  {

                       this.Paginacion.Pagina = 1;
                       this.paginator.firstPage();
                       
                       this.cargarRegistros();

                              Swal.fire({
                              title: 'Eliminado',
                              text: `El género fue eliminado con éxito`,
                              icon: 'success',
                              timer: 2000,
                              showConfirmButton: false
                         });                   
                         
                 },
                 error: (error: any) =>{

                  alert("Error");
                       let errores = extraerErrores(error);
                       this.errores = errores;
                 }
 });

}

primeraLetrmaMayuscula(texto: string): string
{
     return texto.charAt(0).toUpperCase() + texto.slice(1);
}



}

