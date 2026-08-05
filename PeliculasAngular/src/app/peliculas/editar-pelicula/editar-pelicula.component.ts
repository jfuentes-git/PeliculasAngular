import { ChangeDetectorRef, Component, inject, Input, numberAttribute, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormularioPeliculasComponent } from "../formulario-peliculas/formulario-peliculas.component";
import { ActivatedRoute, Router } from '@angular/router';
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';
import { PeliculasService } from '../peliculas.service';
import { GeneroEdicionDTO } from '../../generos/generos';
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { PeliculaCreacionDTO, PeliculaEdicionDTO } from '../peliculas';
import { ActorAutoCompleteDTO } from '../../actores/actores';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";

  @Component({
    selector: 'app-editar-pelicula',
    imports: [FormularioPeliculasComponent, MostrarErroresComponent, CargandoComponent],
    templateUrl: './editar-pelicula.component.html',
    styleUrl: './editar-pelicula.component.css',
      viewProviders:
                [
                     { provide: SERVICIO_CRUD_TOKEN, useClass: PeliculasService }
                ]
  })

  export class EditarPeliculaComponent implements OnInit {
    
  @Input({transform:numberAttribute})
   id!: number;  

   loading!: boolean;

private route = inject(ActivatedRoute);


ngOnInit(): void {
  
  this.loading = true;

        this.peliculasService.ActualizarGet(this.id).subscribe({

        next: (modelo) => {
          
       this.pelicula = modelo.pelicula;

        this.actoresSeleccionados = modelo.actores as ActorAutoCompleteDTO[];
       
        this.generosSeleccionados = (modelo.generosSeleccionados ?? []).map((genero: GeneroEdicionDTO) => {
                        return <SelectorMultipleDTO>{ llave: genero.id!, valor: genero.nombre }
        });
        
        this.generosNoSeleccionados = (modelo.generosNoSeleccionados ?? []).map((genero: GeneroEdicionDTO) => {
                        return <SelectorMultipleDTO>{ llave: genero.id!, valor: genero.nombre }
        });

        this.cinesSeleccionados = (modelo.cinesSeleccionados ?? []).map((cine: GeneroEdicionDTO) => {
                        return <SelectorMultipleDTO>{ llave: cine.id!, valor: cine.nombre }
        });

        this.cinesNoSeleccionados = (modelo.cinesNoSeleccionados ?? []).map((cine: GeneroEdicionDTO) => {
                        return <SelectorMultipleDTO>{ llave: cine.id!, valor: cine.nombre }
        });     

      },
           error: (err) => {
           console.error(err);
       },
            complete: () => {
            this.loading = false;
      }

      });
  // });

}

     
    pelicula: PeliculaEdicionDTO | undefined;
    generosSeleccionados: SelectorMultipleDTO[] = [];
    generosNoSeleccionados: SelectorMultipleDTO[] = [];
    cinesSeleccionados: SelectorMultipleDTO[] = [];
    cinesNoSeleccionados: SelectorMultipleDTO[] = [];
    actoresSeleccionados: ActorAutoCompleteDTO[] = [];

    private router = inject(Router);
    peliculasService = inject(PeliculasService);

    errores: ErroresRespuestaAPI[] = [];
    
  
      GuardaraCambios(pelicula: PeliculaCreacionDTO)
      {
            
         console.log({pelicula})

           this.peliculasService.Actualizar(this.id, pelicula).subscribe({
              
            next: ()=>{

                this.router.navigate(['/']);
            },
            error: (error)=> {

                  const errores = extraerErrores(error);  
                  this.errores = errores;
            }    
          

           })             
      }


      imprimeid(id:number){
            alert("El numero recibido es: " +  id);
      }
}

    
