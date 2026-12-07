import { Component, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { InputImgComponent } from '../../compartidos/componentes/input-img/input-img.component';
import { MatButtonModule } from '@angular/material/button';
import { PeliculaCreacionDTO, PeliculaEdicionDTO } from '../peliculas';
import moment from 'moment';
import { SelectorMultipleComponent } from "../../compartidos/componentes/selector-multiple/selector-multiple.component";
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { AutocompleteActoresComponent } from "../../actores/autocomplete-actores/autocomplete-actores.component";
import { ActorAutoCompleteDTO } from '../../actores/actores';


@Component({
  selector: 'app-formulario-peliculas',
  standalone: true,
  imports: [MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatButtonModule, RouterLink, MatDatepickerModule, InputImgComponent, SelectorMultipleComponent, AutocompleteActoresComponent],
  templateUrl: './formulario-peliculas.component.html',
  styleUrl: './formulario-peliculas.component.css',
})


export class FormularioPeliculasComponent implements OnChanges{

  @Input() 
  modelo?: PeliculaEdicionDTO

  ngOnChanges(changes: SimpleChanges): void {

     if (changes['modelo'] && changes['modelo'].currentValue) {
      this.formulario.patchValue(this.modelo!);

  }
}

@Output() 
posteoFormulario  = new EventEmitter<PeliculaCreacionDTO>();

titulo?:string = "Poster de la Película"

@Input({required:true})
GenerosNoSeleccionados!: SelectorMultipleDTO[];

@Input({required:true})
GenerosSeleccionados!: SelectorMultipleDTO[];

@Input({required:true})
CinesNoSeleccionados!: SelectorMultipleDTO[];

@Input({required:true})
CinesSeleccionados!: SelectorMultipleDTO[];

@Input({required:true})
actoresYaSeleccionados!: ActorAutoCompleteDTO[];

private formbuilder = inject(FormBuilder);


 //Crear Formulario Reactivo
  formulario = this.formbuilder.group
  ({
          titulo:['',{validators:[Validators.required]}],
          fechaLanzamiento: new FormControl<Date | null >(null,{validators:[Validators.required]}),
          trailer:[''],
          poster: new FormControl<File |string | null>(null)
  });

  ObtenerErrorCampoTitulo(): string 
  {

    let titulo = this.formulario.controls.titulo;

    if(titulo?.hasError('required'))
    return 'El titulo es requerido';

    return '';

  }

  ObtenerErrorCampoFechaLanzamiento(): string 
  {
     let fechalanzamiento = this.formulario.controls.fechaLanzamiento;

     if(fechalanzamiento?.hasError('required'))
     return 'La fecha de lanzamiento es requerida';

     if(fechalanzamiento?.hasError('pasada'))
     return fechalanzamiento.getError('pasada').mensaje;

     return '';

  }

  
GuardarCambios() 
{
  
        if(this.formulario.invalid)
        return;
  
        const pelicula = this.formulario.value as PeliculaCreacionDTO;
        pelicula.fechaLanzamiento = moment(pelicula.fechaLanzamiento).toDate();
  
        //Si no hay modificación en la foto, se queda como estaba.
        if(typeof pelicula.poster === "string"){
          pelicula.poster = undefined;
        }

        const generosIds = this.GenerosSeleccionados.map(val=>val.llave);
        pelicula.generosIds = generosIds;

        const cinesIds = this.CinesSeleccionados.map(val=>val.llave);
        pelicula.cinesIds = cinesIds;

        pelicula.actores = this.actoresYaSeleccionados;
        
        this.posteoFormulario.emit(pelicula);    
}

  archivoSeleccionado(file: File){
     this.formulario.controls.poster.setValue(file);
  }


  obtenActoresSeleccionados(actores: ActorAutoCompleteDTO[])
  {
       this.actoresYaSeleccionados = actores;
  }

}