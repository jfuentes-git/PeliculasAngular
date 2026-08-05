import { HttpClient, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { PaginacionDTO } from "../modelos/PaginacionDTO";
import { construirQueryParams } from "../funciones/construirQueryParams";

export class ServicioGenerico<TEdicion,TCreacion,> {

  constructor( 
    protected http: HttpClient,
    protected urlBase: string
  )
  {}

  obtenerTodos(): Observable<TEdicion[]> {
    return this.http.get<TEdicion[]>(this.urlBase);
  }

  obtenerPorId(id: number): Observable<TEdicion> {
    return this.http.get<TEdicion>(`${this.urlBase}/${id}`);
  }

  crear(entidad: TCreacion): Observable<string> {
    return this.http.post<string>(this.urlBase, entidad);
  }

  actualizar(id: number, entidad: TCreacion): Observable<any> {
    return this.http.put(`${this.urlBase}/${id}`, entidad);
  }

  borrar(id: number): Observable<string> {
    return this.http.delete<string>(`${this.urlBase}/${id}`, {
      responseType: 'text' as 'json'
    });
  }

  obtenerPaginado(paginacion: PaginacionDTO)
    : Observable<HttpResponse<TEdicion[]>> {
    const queryParams = construirQueryParams(paginacion);
    return this.http.get<TEdicion[]>(this.urlBase, {params: queryParams,observe: 'response'});
    
  }
}