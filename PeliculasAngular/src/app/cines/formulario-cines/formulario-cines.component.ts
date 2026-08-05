import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { CineCreacionDTO, CineEdicionDTO } from '../cines';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MapaComponent } from "../../compartidos/componentes/mapa/mapa.component";
import { Coordenada } from '../../compartidos/componentes/mapa/Coordenada';

@Component
({
  selector: 'app-formulario-cines',
  standalone:true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink, ReactiveFormsModule, MapaComponent],
  templateUrl: './formulario-cines.component.html',
  styleUrl: './formulario-cines.component.css',
})

export class FormularioCinesComponent implements OnInit{
ngOnInit(): void   
{
  //Si traigo datos del modelo, los asigno al formulario para mostrar los datos en el formulario.
   if(this.modelo !== undefined)
   {
      this.form.patchValue(this.modelo);
      this.coordenasIniciales.push({latitud:this.modelo.latitud , longitud:this.modelo.longitud});
   }

}

@Input()
modelo?: CineEdicionDTO;

@Output() 
posteoFormulario  = new EventEmitter<CineCreacionDTO>();

coordenasIniciales: Coordenada[] = [];

private formbuilder = inject(FormBuilder);


  //Crear Formulario Reactivo

  form = this.formbuilder.group
  ({
          //Valor inicial y validaciones.
          nombre:['',{validators:[Validators.required]}],
          latitud: new FormControl<number|null>(null,[Validators.required]),
          longitud: new FormControl<number|null>(null,[Validators.required]),
  });

  ObtenerErrorCampoNombre(): string 
  {

    let nombre = this.form.controls.nombre;

    if(nombre?.hasError('required'))
    return 'El nombre es requerido';
 
    return '';

  }
      
  GuardarCambios()
  {
        
    if(!this.form.valid)
    return;

    const cine = this.form.value as CineCreacionDTO; 
    this.posteoFormulario.emit(cine);
    
  }

   coordenadaSeleccionada(coordenada: Coordenada) 
   {  
      this.form.patchValue(coordenada);
    //  console.log(this.form.value);
  }

}
