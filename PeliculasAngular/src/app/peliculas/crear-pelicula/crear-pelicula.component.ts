import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { PeliculaCreacionDTO } from '../peliculas';
import { FormularioPeliculasComponent } from "../formulario-peliculas/formulario-peliculas.component";
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { ActorAutoCompleteDTO } from '../../actores/actores';
import { PeliculasService } from '../peliculas.service';
import { GeneroEdicionDTO } from '../../generos/generos';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { CineEdicionDTO } from '../../cines/cines';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";


@Component({
  selector: 'app-crear-pelicula',
  standalone: true,
  imports: [MatButtonModule, FormularioPeliculasComponent, MostrarErroresComponent, CargandoComponent],
  templateUrl: './crear-pelicula.component.html',
  styleUrl: './crear-pelicula.component.css',
})
export class CrearPeliculaComponent {

  private cdr = inject(ChangeDetectorRef);
    
  private peliculasService = inject(PeliculasService);
  errores: ErroresRespuestaAPI[] = [];


constructor(){
  
    this.peliculasService.crearGet().subscribe
     ({
        next:(modelo) => {

            this.GenerosNoSeleccionados = (modelo.generos ?? []).map((genero: GeneroEdicionDTO) => {
                return <SelectorMultipleDTO>{ llave: genero.id!, valor: genero.nombre }
            });

            this.CinesNoSeleccionados = (modelo.cines ?? []).map((cine: CineEdicionDTO) => {
                return <SelectorMultipleDTO>{ llave: cine.id!, valor: cine.nombre }
            });

              this.cdr.detectChanges(); 
          }
          ,
          
          error: (error) => {
            this.errores = extraerErrores(error);
          }
     });

}


router = inject(Router);
  
//Variables y Arreglos para Generos
GenerosSeleccionados: SelectorMultipleDTO[] = [];
GenerosNoSeleccionados: SelectorMultipleDTO[] = [];
   
//Variables y Arreglos para Cines
CinesSeleccionados: SelectorMultipleDTO[] = [];
CinesNoSeleccionados: SelectorMultipleDTO[] = [];

//En creación de actores no se envia ninguno ya que es nuevo
actoresSeleccionados: ActorAutoCompleteDTO[] = [];

GuardaraCambios(pelicula: PeliculaCreacionDTO)
{
  this.peliculasService.crear(pelicula).subscribe
  ({
     next: (peliculaCreada) => {
        console.log('Pelicula creada:', peliculaCreada);
        this.router.navigate(['/']);

    },
    
    error: (error) => {
        this.errores = extraerErrores(error);
    }
  });

}

}

