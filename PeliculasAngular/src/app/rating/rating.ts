import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { PuntajeDTO } from '../peliculas/peliculas';

@Injectable({
  providedIn: 'root',
})
export class RatingService {

constructor(){};

private urlBase = environment.URL + "/rating";
private http = inject(HttpClient);

puntuar(ratingCreacionDTO: PuntajeDTO)
{
         return this.http.post(this.urlBase, ratingCreacionDTO);
}

}
