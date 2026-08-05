import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { Observable } from 'rxjs';
import { CineCreacionDTO, CineEdicionDTO } from './cines';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';

@Injectable({
  providedIn: 'root',
})
export class CinesService {
  

   private http = inject(HttpClient);
   private urlBase = environment.URL + "/cines";

  //Cambio solo la solicitud del arreglo por HttpResponse, para obtener el cuerpo de la respuesta y los headers.
  
  public obtenerPaginado(paginacion: PaginacionDTO) : Observable<HttpResponse<CineEdicionDTO[]>>
  {
        let  queryParams = construirQueryParams(paginacion); 
        
        return this.http.get<CineEdicionDTO[]>(this.urlBase, {params: queryParams, observe:'response'});
  }

 public obtenerPorId(id: number) : Observable<CineEdicionDTO>
 {
              return this.http.get<CineEdicionDTO>(`${this.urlBase}/${id}`);
 }
  
  public actualizar(id : number, Cine: CineCreacionDTO):Observable<any>
 {
              return this.http.put(`${this.urlBase}/${id}`, Cine, {responseType: 'text'});
 } 

 public crear(Cine: CineCreacionDTO) : Observable<any>
 {
              return this.http.post<string>(this.urlBase, Cine);
 } 

public borrar(id: number): Observable<string> {
    return this.http.delete<string>(`${this.urlBase}/${id}`, {
         responseType: 'text' as 'json'
 });

 }


}
