import { Component, EventEmitter, inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, MaxLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { primeraLetra } from '../../compartidos/funciones/validaciones';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { GeneroCreacionDTO, GeneroEdicionDTO } from '../generos';

@Component
({
  selector: 'app-formulario-genero',
  imports: [MatButtonModule,RouterLink,MatFormFieldModule,ReactiveFormsModule,MatInputModule],
  templateUrl: './formulario-genero.component.html',
  styleUrl: './formulario-genero.component.css',
})

export class FormularioGeneroComponent implements OnInit  {
ngOnInit(): void 
{     
  //  Si traigo datos del modelo, lo asigno al formulario para mostrar los datos en el formulario.
   if(this.modelo !== undefined)
   {
      this.formulario.patchValue(this.modelo);    
   }
  
}

@Input()
modelo?: GeneroEdicionDTO;

@Output() posteoFormulario  = new EventEmitter<GeneroCreacionDTO>();

private formbuilder = inject(FormBuilder);

  //Crar Formulario Reactivo
  formulario = this.formbuilder.group
  ({
         id: [this.modelo?.id],
         nombre:['',{validators:[Validators.required,primeraLetra(),Validators.maxLength(50)]}],
  });

  ObtenerErrorCampoNombre(): string {

      //Obtener el control del formulario
      let nombre = this.formulario.controls.nombre;

      if(nombre?.hasError('required'))
      return 'El nombre es requerido';
 
      if(nombre?.hasError('primeraLetraMayuscula'))
      return nombre.getError('primeraLetraMayuscula')?.mensaje; 

      if(nombre?.hasError('maxlength'))
      return  `El número máximo de caracteres es ${nombre.getError('maxlength')?.requiredLength} caracteres.`;

      return '';

  }

  GuardarCambios(){
        
        if(this.formulario.invalid)
        return;

        const genero = this.formulario.value as GeneroCreacionDTO; 
        
        this.posteoFormulario.emit(genero);

      }

}
