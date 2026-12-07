import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { toBase64 } from '../../funciones/toBase64';
import { environment } from '../../../../environments/environment';
import { getUrlImagenCompleta } from '../../funciones/getUrlImagenCompleta';


@Component({
  selector: 'app-input-img',
  imports: [MatButtonModule],
  templateUrl: './input-img.component.html',
  styleUrl: './input-img.component.css',
})
export class InputImgComponent {

@Input({required : true})
titulo?: string;

@Input({required : true})
urlImagenActual?: string;

@Output()
archivoSeleccionado = new EventEmitter<File>();

imagenBase64?: string;

getUrlImagenCompleta = getUrlImagenCompleta;

 cambio(event: Event)
 {
    const input = event.target as HTMLInputElement;
    
    if(input.files && input.files.length>0){
    const file: File = input.files[0];

    toBase64(file).then(data => this.imagenBase64 = data)
    .catch(error  => console.log(error));

    this.archivoSeleccionado.emit(file);

    //Elmino la imagen que venia de la edición.
    this.urlImagenActual = undefined;
    
  }

}

}
