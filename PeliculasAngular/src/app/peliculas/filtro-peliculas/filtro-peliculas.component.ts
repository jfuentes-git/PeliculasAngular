import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ListadoPeliculasComponent } from '../listado-peliculas/listado-peliculas.component';
import { FiltroPeliculas } from './filtro-peliculas';
import { Location} from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PeliculasService } from '../peliculas.service';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { PeliculaEdicionDTO } from '../peliculas';
import { GenerosService } from '../../generos/generos.service';
import { GeneroEdicionDTO } from '../../generos/generos';
import { PaginacionDTO } from '../../compartidos/modelos/PaginacionDTO';
import { MatPaginator, PageEvent } from "@angular/material/paginator";
import { debounceTime } from 'rxjs';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";

@Component
({
  selector: 'app-filtro-peliculas',
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatSelectModule, MatCheckboxModule, ListadoPeliculasComponent, MatPaginator, MostrarErroresComponent],
  templateUrl: './filtro-peliculas.component.html',
  styleUrl: './filtro-peliculas.component.css',
})
export class FiltroPeliculasComponent  implements OnInit {

  private peliculasService = inject(PeliculasService);
  private generosService = inject(GenerosService);

  Peliculas:PeliculaEdicionDTO[] = [];
  generos : GeneroEdicionDTO [] =  [];
  errores: ErroresRespuestaAPI[] = [];

  //Paginación inicial, se puede cambiar al hacer click en el paginador.
  Paginacion : PaginacionDTO = {Pagina: 1, RecorsPorPagina: 10};
  cantidadTotalRegistros : number = 0;
  peticion: number = 0;

  ngOnInit():void
  {  

  this.ObtenerGeneros();

  this.leerValoresURL()

  this.buscarPeliculas(this.form.value as FiltroPeliculas)

  this.form.valueChanges
          //Para no entrar al subscribe inmediantamente cuando se escribe algo si no hasta que pasen 500 ms.
            .pipe(debounceTime(500))
            .subscribe(valores =>{

            this.buscarPeliculas(valores as FiltroPeliculas)         
            this.escribirParametrosBusquedaEnURL((valores as FiltroPeliculas))
            
  });

}



leerValoresURL(){

  this.activatedRoute.queryParams.subscribe((params: any) => {

    const valoresFiltrados: FiltroPeliculas = 
    {
        titulo: params.titulo ?? '',
        enCines: params.enCines === 'true',
        proximosEstrenos: params.proximosEstrenos === 'true',
        generoId: Number(params.generoId) || 0

    };

        this.form.patchValue(valoresFiltrados);

  });

};


limpiar()
{
    this.form.patchValue({titulo:'', generoId:0 , proximosEstrenos:false, enCines:false,})
}



private formbuilder = inject(FormBuilder);
private locacion = inject(Location);
private activatedRoute = inject(ActivatedRoute);


escribirParametrosBusquedaEnURL(valores:FiltroPeliculas){
  let queryString = [];


  if(valores.titulo){
    queryString.push(`titulo=${encodeURIComponent(valores.titulo)}`)
  }

  
  if(valores.generoId !== 0){
    queryString.push(`generoId=${encodeURIComponent(valores.generoId)}`)
  }

    if(valores.proximosEstrenos){
    queryString.push(`proximosEstrenos=${valores.proximosEstrenos}`)
  }

    if(valores.enCines){
    queryString.push(`enCines=${valores.enCines}`)
  }

  this.locacion.replaceState('peliculas/filtrar', queryString.join('&'))

}

  //Crear Formulario Reactivo
  form = this.formbuilder.nonNullable.group
  ({
         titulo:'',
         enCines: false,
         proximosEstrenos: false,
         generoId: 0,

  });


  buscarPeliculas(valores: FiltroPeliculas){ 

    valores.Pagina= this.Paginacion.Pagina;
    valores.RecordsPorPagina = this.Paginacion.RecorsPorPagina; 

        this.peliculasService.filtrar(valores).subscribe

            ({
                next: (peliculas) =>
                {
                       this.Peliculas = peliculas.body as PeliculaEdicionDTO[];
                       const cabecera = peliculas.headers.get("cantidad-total-registros") as string

                       this.cantidadTotalRegistros = parseInt(cabecera,10);   

                },
                  error: (error) =>{
                         const errores = (error);  
                         this.errores = errores;
              }
            });
  }

actualizarPaginacion(datos: PageEvent)
{
     
     this.Paginacion = {Pagina: datos.pageIndex + 1, RecorsPorPagina: datos.pageSize };   
     this.buscarPeliculas(this.form.value as FiltroPeliculas)

}

  ObtenerGeneros()
  { 
        this.generosService.obtenerTodos().subscribe

            ({
                next: (generos) =>
                {
                       this.generos = generos;
                },
                  error: (error) =>{
                         const errores = (error);  
                         this.errores = errores;
              }
            });
  }

}
