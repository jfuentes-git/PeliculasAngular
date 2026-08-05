import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { SelectorMultipleDTO } from './SelectorMultipleModelo';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-selector-multiple',
  imports: [MatButton],
  templateUrl: './selector-multiple.component.html',
  styleUrl: './selector-multiple.component.css',
})

export class SelectorMultipleComponent {

@Input({required: true})
Seleccionados!: SelectorMultipleDTO[];

@Input({required: true})
NoSeleccionados!: SelectorMultipleDTO[];

@Output() cambio = new EventEmitter<{
  Seleccionados: SelectorMultipleDTO[] , NoSeleccionados: SelectorMultipleDTO[]
}>();

Seleccionar(elemento: SelectorMultipleDTO)
{
  
this.Seleccionados = [...this.Seleccionados, elemento];

this.NoSeleccionados = this.NoSeleccionados.filter((el) => el.llave !== elemento.llave);

this.emitircambios();


}

DesSeleccionar(elemento: SelectorMultipleDTO)
{

this.NoSeleccionados = [...this.NoSeleccionados, elemento];

this.Seleccionados = this.Seleccionados.filter((el) => el.llave !== elemento.llave);

this.emitircambios();

}

SeleccionarTodo(){

  this.Seleccionados.push(...this.NoSeleccionados);
  this.NoSeleccionados.length = 0;

  this.emitircambios();

}

DesSeleccionarTodo(){

  this.NoSeleccionados.push(...this.Seleccionados);
  this.Seleccionados.length = 0;

  this.emitircambios();

}

emitircambios(){

  this.cambio.emit({Seleccionados: this.Seleccionados, NoSeleccionados: this.NoSeleccionados});
}

}
