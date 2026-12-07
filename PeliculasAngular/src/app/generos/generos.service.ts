import { inject, Injectable } from '@angular/core';
import { GeneroCreacionDTO, GeneroEdicionDTO } from './generos';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { IServicioCRUD } from '../compartidos/interfaces/IServicioCRUD';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class GenerosService implements IServicioCRUD<GeneroEdicionDTO, GeneroCreacionDTO> {
  
private http = inject(HttpClient);
private urlBase = environment.URL + "/generos";

  //Cambio solo la solicitud del arreglo por HttpResponse, para obtener el cuerpo de la respuesta y los headers.
  
  public obtenerPaginado(paginacion: PaginacionDTO) : Observable<HttpResponse<GeneroEdicionDTO[]>>
  {
        let  queryParams = construirQueryParams(paginacion); 
        
        return this.http.get<GeneroEdicionDTO[]>(`${this.urlBase}`, {params: queryParams, observe:'response'});

  }

 public obtenerPorId(id: number) : Observable<GeneroEdicionDTO>
 {
              return this.http.get<GeneroEdicionDTO>(`${this.urlBase}/${id}`);
 }
  
  public actualizar(id : number, Genero: GeneroCreacionDTO):Observable<any>
 {
              return this.http.put(`${this.urlBase}/${id}`, Genero);
 } 

 public crear(Genero: GeneroCreacionDTO) : Observable<any>
 {
              return this.http.post<string>(this.urlBase, Genero);
 } 

public borrar(id: number): Observable<string> {
    return this.http.delete<string>(`${this.urlBase}/${id}`, {
         responseType: 'text' as 'json'
 });

 }

 public obtenerTodos() : Observable<GeneroEdicionDTO[]>
 {
              return this.http.get<GeneroEdicionDTO[]>(`${this.urlBase}/todos`);
 }

 }

