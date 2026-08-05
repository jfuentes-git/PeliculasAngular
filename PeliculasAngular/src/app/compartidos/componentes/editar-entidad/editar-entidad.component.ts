import { Component, ComponentRef, inject, Input, numberAttribute, OnChanges, OnInit, SimpleChanges, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { ErroresRespuestaAPI } from '../../funciones/Errores';
import { extraerErrores } from '../../funciones/extraerErrores';
import { IServicioCRUD } from '../../interfaces/IServicioCRUD';
import { SERVICIO_CRUD_TOKEN } from '../../proveedores/proveedores';
import { MostrarErroresComponent } from "../mostrar-errores/mostrar-errores.component";
import { CargandoComponent } from "../cargando/cargando.component";
import { FormularioBase } from '../../../formularios/formulariobase';

@Component({
  selector: 'app-editar-entidad',
  imports: [MostrarErroresComponent, CargandoComponent],
  templateUrl: './editar-entidad.component.html',
  styleUrl: './editar-entidad.component.css',
})

export class EditarEntidadComponent <TDTO, TCreacionDTO> implements OnInit {
ngOnInit(): void {

  this.servicioCRUD.obtenerPorId(this.id).subscribe 
  ({
      next:(EntitadEdicionDTO)=>
      {        
           this.cargarComponente(EntitadEdicionDTO);
      },
      error:(error)=>{
            
            const errores = extraerErrores(error);  
            this.errores = errores;
      }

  });

}

cargarComponente(entidadBD:any){

 this.contenedorFormulario.clear();

      this.componentRef = this.contenedorFormulario.createComponent(this.formulario);   
      this.componentRef.instance.modelo = entidadBD;

      this.componentRef.instance.posteoFormulario.subscribe((datosFormulario:any) => {
      this.GuardaraCambios(datosFormulario) 
      });

      this.cargando = false;
}


@Input({transform:numberAttribute})
id!: number; 
  
@Input({required: true}) 
titulo!: string;

@Input({required: true}) 
rutaIndice!: string;

@Input({required: true}) 
formulario!: Type<FormularioBase>;; //El formulario se recibe como un componente, por eso se define como any.

errores: ErroresRespuestaAPI[] = [];

servicioCRUD = inject(SERVICIO_CRUD_TOKEN) as IServicioCRUD<TDTO, TCreacionDTO>;

private router = inject(Router);

cargando = true;

@ViewChild('contenedorFormulario', {read:ViewContainerRef})
contenedorFormulario!:ViewContainerRef;

private componentRef!: ComponentRef<FormularioBase>;


GuardaraCambios(entidad: TCreacionDTO)
{   
        this.servicioCRUD.actualizar(this.id, entidad).subscribe
        ({
              next: (respuesta) =>
              {
                    // alert(JSON.stringify(respuesta))
                    this.router.navigate([this.rutaIndice]);
             },
              error: (error) =>{
                     const errores = extraerErrores(error);  
                    this.errores = errores;
          }
      });
}


}




