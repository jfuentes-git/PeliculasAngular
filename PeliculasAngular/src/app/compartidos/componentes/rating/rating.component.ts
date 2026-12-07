import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-rating',
  standalone:true,
  imports: [MatIconModule,NgClass],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.css',
})
export class RatingComponent implements OnInit   {
    ngOnInit(): void 
    {
        this.ratingAnterior = this.ratingSeleccionado;
    }

    @Input({required :true , transform: (valor : number ) => Array(valor).fill(0)})
    MaximoRating!: number[] ;

    @Input()
    ratingSeleccionado = 0;

    ratingAnterior = 0; 
  
    // maximoRatingArreglo: any[] = [];

    @Output()
    votado  = new EventEmitter<number>();


  ManejarMouseEnter(indice : number)
  {
      this.ratingSeleccionado = indice  + 1 ;
  }

  ManejarMouseLeave()
  {     
     if(this.ratingAnterior !== 0)
         this.ratingSeleccionado = this.ratingAnterior;
      else
         this.ratingSeleccionado  = 0;  
        
  }

  ManejarClick(){

      this.ratingAnterior = this.ratingSeleccionado;
      this.votado.emit(this.ratingSeleccionado);

  }


}
