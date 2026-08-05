import { Component, EventEmitter, Input, numberAttribute, OnInit, Output } from '@angular/core';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { circle, icon, latLng, LeafletMouseEvent, Marker, marker, MarkerOptions, polygon, tileLayer } from 'leaflet';
import { Coordenada } from './Coordenada';

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [LeafletModule],
  templateUrl: './mapa.component.html',
  styleUrl: './mapa.component.css',
})
export class MapaComponent  implements OnInit {
  ngOnInit(): void
  
{

this.capas = this.coordenadasiniciales.map(valor =>{
  
  //Setea los pines en el mapa, en este caso solo uno, pero se pueden agregar varios.
  const marcador = marker([valor.latitud,valor.longitud],this.markerOptions) 

  if(valor.texto)
     marcador.bindPopup(valor.texto,{autoClose:false ,autoPan:false})

  return marcador;

});

}

@Input()
coordenadasiniciales: Coordenada[] = [];

@Output()
coordinadaSeleccionada = new EventEmitter<Coordenada>();

@Input()
sololectura?: boolean;

markerOptions: MarkerOptions =
{
	icon: icon({
    iconSize:[25,41],
    iconAnchor:[13,41],
		iconUrl: 'assets/marker-icon.png',
		iconRetinaUrl: 'assets/marker-icon-2x.png',
		shadowUrl: 'assets/marker-shadow.png'
   })
}

options = 
{
	layers: 
  [
		tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', 
      { 
        maxZoom: 18, attribution: '...' 
      })
	],
	center: latLng(19.67181542431355,-99.20285414713555),
  zoom:14,
};


capas: Marker<any>[] = [];

 manejarClick(event : LeafletMouseEvent)
 {

   if(this.sololectura)
       return;

   const texto = "";
   const latitud  = event.latlng.lat ;
   const longitud = event.latlng.lng ;

   this.capas = [];
   //Setea los pines en el mapa, en este caso solo uno, pero se pueden agregar varios.
   this.capas.push(marker([latitud,longitud],this.markerOptions));

   this.coordinadaSeleccionada.emit({texto,latitud,longitud})

 }

}
