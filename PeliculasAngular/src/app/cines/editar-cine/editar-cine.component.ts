import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { FormularioCinesComponent } from "../formulario-cines/formulario-cines.component";
import { CineCreacionDTO, CineEdicionDTO } from '../cines';
import { Router } from '@angular/router';
import { SERVICIO_CRUD_TOKEN } from '../../compartidos/proveedores/proveedores';
import { CinesService } from '../cines.service';
import { EditarEntidadComponent } from "../../compartidos/componentes/editar-entidad/editar-entidad.component";

@Component({
  selector: 'app-editar-cine',
  templateUrl: './editar-cine.component.html',
  styleUrl: './editar-cine.component.css',
    viewProviders:
        [
             { provide: SERVICIO_CRUD_TOKEN, useClass: CinesService }
        ],
    imports: [EditarEntidadComponent]
   
})

export class EditarCineComponent{

     private router = inject(Router);

     @Input({transform:numberAttribute})
     id!: number; 
  
     formularioCines = FormularioCinesComponent;
     titulo = "Editar Cine";
     rutaIndice= "/cines/indice-cines";

}
