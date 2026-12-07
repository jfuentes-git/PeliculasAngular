import { Component, Input } from '@angular/core';
import { ErroresRespuestaAPI } from '../../funciones/Errores';

@Component({
  selector: 'app-mostrar-errores',
  imports: [],
  templateUrl: './mostrar-errores.component.html',
  styleUrl: './mostrar-errores.component.css',
})
export class MostrarErroresComponent {

    @Input({required : true})
    Errores: ErroresRespuestaAPI[] = [];

}
