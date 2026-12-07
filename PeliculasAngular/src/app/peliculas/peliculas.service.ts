import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { LandingPageDTO, PeliculaCreacionDTO, PeliculaEdicionDTO, PeliculaPostGetDTO, PeliculasPutGetDTO, RespuestaApi } from './peliculas';
import { Observable, tap, throwError } from 'rxjs';
import { JsonPipe } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  
private http = inject(HttpClient);
private urlBase = environment.URL + "/peliculas";

  public crearGet() : Observable<PeliculaPostGetDTO>
  {
   console.log(environment.URL + "/peliculas/PostGet")

        return this.http.get<PeliculaPostGetDTO>(`${this.urlBase}/PostGet`).pipe(
        tap(res => console.log('API response:', res))
  );}
  
  
   public crear(pelicula: PeliculaCreacionDTO) : Observable<PeliculaEdicionDTO>
   {       
         const FormData = this.construirFormData(pelicula); 
         return this.http.post<PeliculaEdicionDTO>(this.urlBase, FormData);

   } 

  public ActualizarGet(id: number): Observable<PeliculasPutGetDTO>
   {
           return this.http.get<PeliculasPutGetDTO>(`${this.urlBase}/PutGet/${id}`);
   } 
  

   public Actualizar(id : number, pelicula: PeliculaCreacionDTO) : Observable<any>
   {
         const FormData = this.construirFormData(pelicula); 
         
         return this.http.put<any>(`${this.urlBase}/${id}`, FormData);
   }

   public construirFormData(Pelicula: PeliculaCreacionDTO): FormData
   {

      const formData = new FormData();  
     
       formData.append('Titulo', Pelicula.titulo);
       formData.append('FechaLanzamiento', Pelicula.fechaLanzamiento.toISOString().split('T')[0]);   

        if(Pelicula.trailer)  {
                 formData.append('Trailer', Pelicula.trailer);
        }
   
        if(Pelicula.poster)  {
                formData.append('Poster', Pelicula.poster);
        }

        if(Pelicula.generosIds)  {
                 formData.append('GenerosIds', JSON.stringify(Pelicula.generosIds));
        }

        if(Pelicula.cinesIds)  {
                 formData.append('CinesIds', JSON.stringify(Pelicula.cinesIds));
        }

        if(Pelicula.actores)  {
                 formData.append('Actores', JSON.stringify(Pelicula.actores));
        }

       return formData;
   
   }

     public obtenerLandingPage() : Observable<LandingPageDTO>
     {
        return this.http.get<LandingPageDTO>(`${this.urlBase}/landing`);
     }

     public ObtenerPorId(id:number) : Observable<PeliculaEdicionDTO>
     {
        return this.http.get<PeliculaEdicionDTO>(`${this.urlBase}/${id}`);
     }

   public filtrar(valores:any): Observable<HttpResponse<PeliculaEdicionDTO[]>>
   {
         const params = new HttpParams({fromObject:valores});
         return this.http.get<PeliculaEdicionDTO[]>(`${this.urlBase}/filtrar`,{ params, observe: 'response'});
   }

   
   public borrar(id: number)
   {
      return this.http.delete(`${this.urlBase}/${id}`, {  
   });
  
   }


}
