import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { PeliculasService } from '../peliculas.service';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { PeliculaEdicionDTO, PuntajeDTO } from '../peliculas';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";
import { MatChipsModule } from '@angular/material/chips';
import { RouterLink } from "@angular/router";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Coordenada } from '../../compartidos/componentes/mapa/Coordenada';
import { MapaComponent } from "../../compartidos/componentes/mapa/mapa.component";
import { RatingService } from '../../rating/rating';
import { RatingComponent } from "../../compartidos/componentes/rating/rating.component";
import Swal from 'sweetalert2';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { AutorizadoComponent } from '../../seguridad/autorizado/autorizado.component';
import { getUrlImagenCompleta } from '../../compartidos/funciones/getUrlImagenCompleta';

@Component({
  selector: 'app-detalle-pelicula',
  imports: [CargandoComponent, MatChipsModule, RouterLink, MapaComponent, RatingComponent, MostrarErroresComponent, AutorizadoComponent],
  templateUrl: './detalle-pelicula.component.html',
  styleUrl: './detalle-pelicula.component.css',
})
export class DetallePeliculaComponent  implements OnInit {

  @Input({transform:numberAttribute})
  id!: number; 

  pelicula!: PeliculaEdicionDTO;
  
  private peliculasService = inject(PeliculasService);
  private ratingService = inject(RatingService);

  private sanitizer = inject(DomSanitizer);
  errores: ErroresRespuestaAPI[] = [];

  trailerURL!: SafeResourceUrl;

  coordenadas! : Coordenada[];

  puntaje! : PuntajeDTO;

  urlImagemCompleta!: string;

  getUrlImagenCompleta = getUrlImagenCompleta;

  ngOnInit(): void {
    
  this.cargarPelicula();

  }

  
cargarPelicula(){

  this.peliculasService.ObtenerPorId(this.id).subscribe

       ({
          next:(pelicula) => {     
              
              pelicula.fechaLanzamiento = new Date(pelicula.fechaLanzamiento);   

              this.trailerURL = this.sanitizarUrl(pelicula.trailer);

              this.coordenadas = (pelicula.cines ?? []).map((cine) => {
                              return <Coordenada>{latitud:cine.latitud , longitud: cine.longitud , texto: cine.nombre}
              });

              this.pelicula = pelicula;
                        
            }
            ,      
            error: (error) => {
              this.errores = extraerErrores(error);
            }
       });
  }

  sanitizarUrl(PeliculaUrl : string) : SafeResourceUrl | string {

      if(!PeliculaUrl)
          return '';
    
      let urlYouTube = "https://www.youtube.com/embed/";
      let textoBusqueda = "v="
      var videoid: string = ''; 

      const partes = PeliculaUrl.split(textoBusqueda);

      if (partes.length > 1)
            videoid = partes[1];
      
      var posicionampersand = videoid.indexOf("&");
       
      if(posicionampersand !== -1)
           videoid = videoid.slice(0,posicionampersand);
   
      console.log("El video es: " + `${urlYouTube}${videoid}`);

      return this.sanitizer.bypassSecurityTrustResourceUrl(       
             `${urlYouTube}${videoid}`
       )    
  }

  puntuar(puntuacion:number)
  {

  this.puntaje = {PeliculaId: this.id , Puntuacion: puntuacion};

    this.ratingService.puntuar(this.puntaje).subscribe
    ({       
       next: (response)=>
       {
             this.cargarPelicula();
             Swal.fire('Exitoso',"Tu puntuación se guardo con exito",'success');
       },    
      error: (error) => 
      {
              this.errores = extraerErrores(error);
      }

    })              
}

}



