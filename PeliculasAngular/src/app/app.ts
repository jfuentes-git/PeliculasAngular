import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from "./compartidos/componentes/menu/menu.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ MenuComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',

})

export class App implements OnInit{
     ngOnInit(): void
  
{
  this.texto = "Hola";
}


texto!:string;

}


 


  