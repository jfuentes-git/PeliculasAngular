import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { ListadoGenericoComponent } from '../../compartidos/componentes/listado-generico/listado-generico.component';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { PaginacionDTO } from '../../compartidos/modelos/PaginacionDTO';
import { SeguridadService } from '../seguridad-service';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { UsuarioDTO } from '../seguridad';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-indice-usuarios',
  imports: [MatButtonModule,MatTableModule,ListadoGenericoComponent,MatPaginatorModule,SweetAlert2Module,CommonModule],
  templateUrl: './indice-usuarios.component.html',
  styleUrl: './indice-usuarios.component.css',
})
export class IndiceUsuariosComponent {


columnasAMostrar = ["email","acciones"];
Paginacion : PaginacionDTO = { Pagina: 1 , RecorsPorPagina : 10};
cantidadTotalRegistros: number = 0;

servicioSeguridad = inject(SeguridadService);
Errores: ErroresRespuestaAPI[] = [];
usuarios! :UsuarioDTO[];

constructor()
{
  this.cargarRegistros();
}

cargarRegistros(){
  this.servicioSeguridad.obtenerUsuariosPaginado(this.Paginacion).subscribe
  ({
    next: (respuesta)=>{

        this.usuarios = respuesta.body as UsuarioDTO[];
        const cabecera = respuesta.headers.get("cantidad-total-registros") as string       
        this.cantidadTotalRegistros = parseInt(cabecera,10);              

    },
    error:(error)=>{
         const errores = extraerErrores(error);
         this.Errores = errores;
    }

  })

}

actualizarPaginacion(datos: PageEvent){
     
     this.Paginacion = {Pagina: datos.pageIndex + 1, RecorsPorPagina: datos.pageSize };
     this.cargarRegistros();

}


hacerAdmin(email:UsuarioDTO)
{

  this.servicioSeguridad.HacerAdmin(email).subscribe
   ({
      next: (resp) =>
    {
      Swal.fire('Exitoso',`El usuario ${email} ahora es admin.`,'success');
    },
      error:(err)=>
      {
        const errores = extraerErrores(err);
        this.Errores = errores;
      }
  
    }); 
}

removerAdmin(email:UsuarioDTO)
{

  this.servicioSeguridad.RemoverAdmin(email).subscribe
   ({
      next: () =>
    {
        Swal.fire('Exitoso',`El usuario ${email} ya no es admin.`,'success');;
    },
      error:(err)=>
      {
        const errores = extraerErrores(err);
        this.Errores = errores;
      }
  
    });  
}

}


