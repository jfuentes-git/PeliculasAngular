import { inject, Injectable } from '@angular/core';
import { ActorAutoCompleteDTO, ActorCreacionDTO, ActorEdicionDTO } from './actores';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { IServicioCRUD } from '../compartidos/interfaces/IServicioCRUD';

@Injectable({
  providedIn: 'root',
})

export class ActoresService implements IServicioCRUD<ActorEdicionDTO, ActorCreacionDTO> {

private http = inject(HttpClient);

private urlBase = environment.URL + "/actores";

constructor()
{}

  //Cambio sólo la solicitud del arreglo por HttpResponse, para obtener el cuerpo de la respuesta y los headers.
  
  public obtenerPaginado(paginacion: PaginacionDTO) : Observable<HttpResponse<ActorEdicionDTO[]>>
  {
              //Construye los query params a partir del objeto paginacion, utilizando la función construirQueryParams.
              let  queryParams = construirQueryParams(paginacion);
                  
              //Crea una url con los parametros incluidos en PaginacioNDTO, por ejemplo:
              // http://localhost:8080/actores?pagina=1&recorsPorPagina=10

              return this.http.get<ActorEdicionDTO[]>(this.urlBase, {params: queryParams, observe:'response'});

  }

 public obtenerPorId(id: number) : Observable<ActorEdicionDTO>
 {
          return this.http.get<ActorEdicionDTO>(`${this.urlBase}/${id}`);
 }

   public obtenerPorNombre(nombre: string) : Observable<ActorAutoCompleteDTO[]>
  { 
          return this.http.get<ActorAutoCompleteDTO[]>(`${this.urlBase}/${nombre}`);
  }

  

 public actualizar(id : number, Actor: ActorCreacionDTO) 
 {
              let FormData = this.construirFormData(Actor);

              return this.http.put(`${this.urlBase}/${id}`, FormData);
 } 

 public crear(Actor: ActorCreacionDTO) : Observable<string>
 {
              let FormData = this.construirFormData(Actor); 

              return this.http.post<string>(this.urlBase, FormData);
 }  

  public borrar(id: number): Observable<string> { 
    return this.http.delete<string>(`${this.urlBase}/${id}`, {
         responseType: 'text' as 'json'
  });

}

public construirFormData(Actor: ActorCreacionDTO): FormData
{
     const formData = new FormData();  
  
    formData.append('nombre', Actor.nombre);
    formData.append('fechaNacimiento', Actor.fechaNacimiento.toISOString().split('T')[0]);    
    if(Actor.foto)  {
      formData.append('foto', Actor.foto);
    }

    return formData;
}


}
