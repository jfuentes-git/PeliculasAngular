import { AfterViewInit, Component, ComponentRef, inject, Input, OnInit, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { ErroresRespuestaAPI } from '../../funciones/Errores';
import { SERVICIO_CRUD_TOKEN } from '../../proveedores/proveedores';
import { IServicioCRUD } from '../../interfaces/IServicioCRUD';
import { Router } from '@angular/router';
import { extraerErrores } from '../../funciones/extraerErrores';
import { MostrarErroresComponent } from "../mostrar-errores/mostrar-errores.component";
import { FormularioBase } from '../../../formularios/formulariobase';

@Component({
  selector: 'app-crear-entidad',
  imports: [MostrarErroresComponent],
  templateUrl: './crear-entidad.component.html',
  styleUrl: './crear-entidad.component.css',
})

export class CrearEntidadComponent <TDTO, TCreacionDTO> implements AfterViewInit {
ngAfterViewInit(): void {
  
      this.componentRef = this.contenedorFormulario.createComponent(this.formulario); 
      this.componentRef.instance.posteoFormulario.subscribe((entidad:any) => {
      this.GuardaraCambios(entidad)   
      
   })

}

@Input({required: true}) 
titulo?: string;

@Input({required: true}) 
rutaIndice!: string;

@Input({required: true}) 
formulario!: Type<FormularioBase>;; //El formulario se recibe como un componente, por eso se define como any.

errores: ErroresRespuestaAPI[] = [];

servicioCRUD = inject(SERVICIO_CRUD_TOKEN) as IServicioCRUD<TDTO, TCreacionDTO>;

private router = inject(Router);

@ViewChild('contenedorFormulario', {read:ViewContainerRef})
contenedorFormulario!:ViewContainerRef;

private componentRef!: ComponentRef<FormularioBase>;

GuardaraCambios(entidad: TCreacionDTO)
{   
        this.servicioCRUD.crear(entidad).subscribe
        ({
              next: (respuesta) =>
              {
                    console.log(respuesta);
                    this.router.navigate([this.rutaIndice]);
             },
              error: (error) =>{
                     const errores = extraerErrores(error);  
                    this.errores = errores;
          }
      });
}


}
