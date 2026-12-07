import { Component, OnInit , Input, inject, Output, EventEmitter } from '@angular/core';
import { ListadoGenericoComponent } from "../../compartidos/componentes/listado-generico/listado-generico.component";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { SwalDirective } from '@sweetalert2/ngx-sweetalert2';
import { PeliculasService } from '../peliculas.service';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { AutorizadoComponent } from "../../seguridad/autorizado/autorizado.component";
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { getUrlImagenCompleta } from '../../compartidos/funciones/getUrlImagenCompleta';

@Component({
  selector: 'app-listado-peliculas',
  standalone :true,
  imports: [ListadoGenericoComponent, MatButtonModule, MatIconModule, RouterLink, SwalDirective, AutorizadoComponent, MostrarErroresComponent],
  templateUrl: './listado-peliculas.component.html',
  styleUrl: './listado-peliculas.component.css',
})

export class ListadoPeliculasComponent  implements OnInit{  
ngOnInit():void
{} 

  // PeliculaNueva!: Pelicula;

    @Input({required : true})
    peliculas!: any[];   

    rutaEditar = "/peliculas/editar";
    errores: ErroresRespuestaAPI[] = [];

    private peliculasService = inject(PeliculasService);

    @Output()
    borrado =  new EventEmitter<void>();

    getUrlImagenCompleta = getUrlImagenCompleta;


  borrar(id:number){ 
        this.peliculasService.borrar(id).subscribe

            ({
                next: (response) =>
                {             
                        this.borrado.emit();
                },
                  error: (error) =>{

                         console.log('ERROR:', error);
                         const errores = extraerErrores(error);  
                         this.errores = errores;
              }
            });
  }

}


