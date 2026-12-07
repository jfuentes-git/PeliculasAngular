import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { CredencialesUsuarioDTO } from '../seguridad';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { RouterLink } from '@angular/router';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-formulario-autenticacion',
  imports: [ ReactiveFormsModule,MatFormFieldModule,MatButtonModule,MatInputModule],
  templateUrl: './formulario-autenticacion.component.html',
  styleUrl: './formulario-autenticacion.component.css',
})
export class FormularioAutenticacionComponent {


  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group
  ({
      email :["",{validators:[Validators.required,Validators.email]}],
      password :["",{validators:[Validators.required]}]

  });


@Input({required : true})
titulo!: string;

@Output()
posteoFormulario = new EventEmitter<CredencialesUsuarioDTO>();


 ObtenerMensajeErrorEmail(): string 
  {

    let email = this.form.controls.email

    if(email?.hasError('required'))
    return 'El email es requerido';
 
    if(email?.hasError('email'))
    return 'El email no es valido';
    
    return '';

  }

  
 ObtenerMensajeErrorPassword(): string 
  {

    let password = this.form.controls.password

    if(password?.hasError('required'))
    return 'El password es requerido';
    
    return '';

  }


  guardarCambios()
  {

          if(this.form.invalid)
          return;
    
          const credenciales = this.form.value as CredencialesUsuarioDTO;
          this.posteoFormulario.emit(credenciales);

  }


}