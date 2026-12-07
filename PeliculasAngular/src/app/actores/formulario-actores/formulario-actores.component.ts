import { Component, EventEmitter, inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { fechaNoPuedeSerFutura, primeraLetra } from '../../compartidos/funciones/validaciones';
import { ActorCreacionDTO, ActorEdicionDTO } from '../actores';
import { MatDatepickerModule } from '@angular/material/datepicker';
import moment from 'moment';
import { InputImgComponent } from "../../compartidos/componentes/input-img/input-img.component";

@Component
({
  selector: 'app-formulario-actores',
  imports: [MatButtonModule, RouterLink, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatDatepickerModule, InputImgComponent],
  templateUrl: './formulario-actores.component.html',
  styleUrl: './formulario-actores.component.css',
})

export class FormularioActoresComponent implements OnInit  {
ngOnInit(): void 
{     
  //Si traigo datos del modelo, los asigno al formulario para mostrar los datos en el formulario.
   if(this.modelo !== undefined)
   {
      //alert("El valor recibido de editar es: " + JSON.stringify(this.modelo) )
      this.formulario.patchValue(this.modelo);
   }

}

@Input()
modelo?: ActorEdicionDTO ;

@Output() 
posteoFormulario  = new EventEmitter<ActorCreacionDTO>();

titulo:string = "Foto del Actor"

private formbuilder = inject(FormBuilder);


 //Crear Formulario Reactivo
  formulario = this.formbuilder.group
  ({
          nombre:['',{validators:[Validators.required,primeraLetra()]}],
          fechaNacimiento: new FormControl<Date | null>(null,{validators:[Validators.required,fechaNoPuedeSerFutura()]}),
          foto: new FormControl<File |string | null>(null)
  });



  ObtenerErrorCampoNombre(): string 
  {

    let nombre = this.formulario.controls.nombre;

    if(nombre?.hasError('required'))
    return 'El nombre es requerido';
 
    if(nombre?.hasError('primeraLetraMayuscula'))
    return nombre.getError('primeraLetraMayuscula')?.mensaje; 
    
    return '';

  }

  ObtenerErrorCampoFechaNacimiento(): string 
  {
     let fechaNacimiento = this.formulario.controls.fechaNacimiento;

     if(fechaNacimiento?.hasError('required'))
     return 'La fecha de nacimiento es requerida';

     if(fechaNacimiento?.hasError('futuro'))
     return fechaNacimiento.getError('futuro').mensaje;

     return '';

  }

  GuardarCambios() 
  {          

      if(this.formulario.invalid)
      return;

      const actor = this.formulario.value as ActorCreacionDTO;
      actor.fechaNacimiento = moment(actor.fechaNacimiento).toDate();

      //Si no hay modificación en la foto, se queda como estaba.
      if(typeof actor.foto === "string"){
          actor.foto = undefined;
      }

      this.posteoFormulario.emit(actor);

  }

  archivoSeleccionado(file: File)
  {
     this.formulario.controls.foto.setValue(file);
  }


}