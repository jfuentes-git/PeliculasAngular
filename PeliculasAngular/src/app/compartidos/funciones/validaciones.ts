
import { N } from '@angular/cdk/keycodes';
import {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';   

export function primeraLetra(): ValidatorFn {
 return (control:AbstractControl):ValidationErrors | null => {
    const valor = <string>control.value;

    if(!valor || valor.length === 0)
        return null;

    const primeraLetra = valor[0];

    if(primeraLetra !== primeraLetra.toUpperCase()){
        return {
            primeraLetraMayuscula: { mensaje: 'La primera letra debe ser mayúscula' }
        }
    }

    return null;        
    // return texto.charAt(0).toUpperCase() + texto.slice(1);

  }
}

// export function fechaNoFuturaValidator(control: AbstractControl) {
//   const fecha = new Date(control.value);
//   return fecha > new Date() ? { fechaFutura: true } : null;
// }


export function fechaNoPuedeSerFutura(): ValidatorFn {
 return (control:AbstractControl):ValidationErrors | null => {

    if (!control.value) 
    return null;

    const fechaEscogidaporelUsuario = new Date(control.value);
    const fechaActual = new Date();

    if(fechaEscogidaporelUsuario > fechaActual)
    {
            return {
            futuro: {
                mensaje: 'La fecha seleccionada no debe ser futura.'
            }
        }
    }

    return null;        
    // return texto.charAt(0).toUpperCase() + texto.slice(1);

  }
}

export function fechaNoPuedeSerPasada(): ValidatorFn {
 return (control:AbstractControl):ValidationErrors | null => {

    
    if (!control.value) 
    return null;


    const fechaEscogidaporelUsuario = new Date(control.value);
    const fechaActual = new Date();

    if(fechaEscogidaporelUsuario < fechaActual)
    {
            return {
            pasada: {
                mensaje: 'La fecha seleccionada no debe ser anterior.'
            }
        }
    }

    return null;        
    // return texto.charAt(0).toUpperCase() + texto.slice(1);

  }
}

// export function fechaNoPuedeSerFutura(control: AbstractControl) {
//   if (!control.value) 
//        return null;

//   const fecha = new Date(control.value);
//   const hoy = new Date();

//   return fecha > hoy
//     ? { fecha: { mensaje: 'La fecha no puede ser mayor a hoy' } }
//     : null;
// }