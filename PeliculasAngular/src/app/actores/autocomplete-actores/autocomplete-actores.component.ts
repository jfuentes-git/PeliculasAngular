import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTable, MatTableModule } from '@angular/material/table';
import { ActorAutoCompleteDTO } from '../actores';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { ErroresRespuestaAPI } from '../../compartidos/funciones/Errores';
import { ActoresService } from '../actores.service';
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";
import { getUrlImagenCompleta } from '../../compartidos/funciones/getUrlImagenCompleta';


@Component({
  selector: 'app-autocomplete-actores',
  imports: [
    MatAutocompleteModule, ReactiveFormsModule, MatFormFieldModule, MatIconModule, FormsModule, MatTableModule, MatInputModule,
    DragDropModule,
    MostrarErroresComponent
],
  templateUrl: './autocomplete-actores.component.html',
  styleUrl: './autocomplete-actores.component.css',
})
export class AutocompleteActoresComponent  implements OnInit{
  ngOnInit(): void {


  this.control.valueChanges.subscribe(valor => {

    if(typeof valor === 'string' && valor.length > 0){
      
     this.AcroresService.obtenerPorNombre(valor).subscribe
      (
        PeliculasActoresDTO => {  this.actores = PeliculasActoresDTO ;});
    }

  });

}


  private cdr = inject(ChangeDetectorRef);  
  private AcroresService = inject(ActoresService);
  errores: ErroresRespuestaAPI[] = [];

  //Se crea un control independiente.
  control = new FormControl();
  
  actores: ActorAutoCompleteDTO[] = [];

  @Input({required:true})
  actoresSeleccionados: ActorAutoCompleteDTO[] = [] ;

  columnasAMostrar = ['imagen','nombre','personaje','acciones'];

  @Output()
  seleccionadosChange = new EventEmitter<ActorAutoCompleteDTO[]>();
  
  //Renderiza la tabla.
  @ViewChild(MatTable) table! : MatTable<ActorAutoCompleteDTO>

  getUrlImagenCompleta = getUrlImagenCompleta;

  actorSeleccionado(event: MatAutocompleteSelectedEvent)
  {
     
   let actorSelected = event.option.value as ActorAutoCompleteDTO;

   //Revisa que no exista ya el actor actual en la tabla
   if(this.actoresSeleccionados.findIndex(x=>x.id == actorSelected.id) < 0)
   {
   
      this.actoresSeleccionados.push(actorSelected);
   
      if(this.table != undefined)
      {
        this.table.renderRows();
      }

  }
       //Limpia el input de autocompletar.
       this.control.patchValue('');
       this.seleccionadosChange.emit(this.actoresSeleccionados);

  }

  eliminar(actor:ActorAutoCompleteDTO){

    let indice = this.actoresSeleccionados.findIndex(x=>x.id == actor.id);
    this.actoresSeleccionados.splice(indice,1);
    this.table.renderRows();

  }

  finalizarArrastre(event: CdkDragDrop<any[]>)
  {
       moveItemInArray(this.actoresSeleccionados, event.previousIndex, event.currentIndex)
       this.table.renderRows();
  }

 
}

