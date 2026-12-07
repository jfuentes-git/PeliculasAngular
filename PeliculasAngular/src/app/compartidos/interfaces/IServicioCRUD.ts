import { Observable } from "rxjs";
import { HttpResponse } from "@angular/common/http";
import { PaginacionDTO } from "../modelos/PaginacionDTO";
import { GeneroCreacionDTO } from "../../generos/generos";

export interface IServicioCRUD<TDTO,TCreacionDTO> {

    obtenerPaginado(paginacion: PaginacionDTO): Observable<HttpResponse<TDTO[]>>;

    obtenerPorId(id: number) : Observable<TDTO>;

    actualizar(id : number, entidad: TCreacionDTO) : Observable<any>;

    crear(entidad: TCreacionDTO) : Observable<any>;

    borrar(id: number): Observable<string>; 

    // obtenerTodos() : Observable<TDTO[]>;

}