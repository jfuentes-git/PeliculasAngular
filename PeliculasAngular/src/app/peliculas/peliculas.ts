//   export interface Pelicula
//   {
//     titulo: string;
//     fechalanzamiento: Date;
//     precio: number;
//     poster: string|null;
//     generos: number[];
//     enCines: boolean,
//     proximosEstrenos: boolean
//   }

import { ActorAutoCompleteDTO } from "../actores/actores";
import { CineEdicionDTO } from "../cines/cines";
import { GeneroCreacionDTO, GeneroEdicionDTO } from "../generos/generos";

export interface PeliculaEdicionDTO{
    id:number;
    titulo:string;
    trailer: string;
    fechaLanzamiento: Date;
    poster?:string

    generos?: GeneroEdicionDTO[];  
    cines?:CineEdicionDTO[];  
    actores?: ActorAutoCompleteDTO[];
    
    votoUsuario?: number;
    promedioVoto?: number;
}

export interface PeliculaCreacionDTO
{
    titulo:string;
    trailer: string;
    fechaLanzamiento: Date;
    poster?:File;
    generosIds?: number[]; 
    cinesIds?: number[];   
    actores?: ActorAutoCompleteDTO[]

}


export interface PeliculaPostGetDTO{   
    generos: GeneroEdicionDTO[];
    cines: CineEdicionDTO[];
}

export interface LandingPageDTO{   

    enCines: PeliculaEdicionDTO[];
    proximosEstrenos: PeliculaEdicionDTO[];

}
 

export interface PeliculasPutGetDTO
{
    pelicula: PeliculaEdicionDTO;
    generosSeleccionados: GeneroEdicionDTO[];
    generosNoSeleccionados: GeneroEdicionDTO[]; 
    cinesNoSeleccionados: CineEdicionDTO[];
    cinesSeleccionados: CineEdicionDTO[];
    actores: ActorAutoCompleteDTO[];
}

export interface PuntajeDTO
{
    PeliculaId: number;
    Puntuacion: number;

}

export interface RespuestaApi
{
   mensaje : string;
}