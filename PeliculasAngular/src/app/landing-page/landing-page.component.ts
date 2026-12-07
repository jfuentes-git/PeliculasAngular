import { Component, inject, OnInit } from '@angular/core';
import { PeliculasService } from '../peliculas/peliculas.service';
import { ErroresRespuestaAPI } from '../compartidos/funciones/Errores';
import { extraerErrores } from '../compartidos/funciones/extraerErrores';
import { ListadoPeliculasComponent } from "../peliculas/listado-peliculas/listado-peliculas.component";
import { MostrarErroresComponent } from "../compartidos/componentes/mostrar-errores/mostrar-errores.component";

  @Component({
    selector: 'app-landing-page',
    standalone: true,  
    imports: [ListadoPeliculasComponent, MostrarErroresComponent],
    templateUrl: './landing-page.component.html',
    styleUrl: './landing-page.component.css',
  })

  export class LandingPageComponent {

    private PeliculasService = inject(PeliculasService);

    errores:ErroresRespuestaAPI[]=[];

    constructor()
    {
         this.cargarPeliculas();       
    }


    
   cargarPeliculas()
   {

    this.PeliculasService.obtenerLandingPage().subscribe
        ({
                 next:(modelo)=>
                 {
                     this.PeliculasEnCines =  modelo.enCines;
                     this.PeliculasProximosEstrenos = modelo.proximosEstrenos;
                 },
                 error:(error)=>
                 {
                      const errores = extraerErrores(error);  
                      this.errores = errores;
                 }
        });
   }

  PeliculasEnCines!: any[];
  PeliculasProximosEstrenos!: any[];

    peliculaBorrada()
    {
       this.cargarPeliculas();           
               
    }
  }

