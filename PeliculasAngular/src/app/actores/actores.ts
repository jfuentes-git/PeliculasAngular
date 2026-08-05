export interface ActorEdicionDTO
{
    id?: number;
    nombre: string;
    fechaNacimiento: Date;  
    foto?: string;
}

export interface ActorCreacionDTO
{ 
    nombre: string;
    fechaNacimiento: Date;
    //Al crearlo es un file, pero al editarlo es un string, por eso se hace la distinción entre ActorCreacionDTO y ActorEdicionDTO.
    foto?: File;
}

export interface ActorAutoCompleteDTO
{ 
    id: number;
    nombre:string;
    personaje:string;
    //Al crearlo es un file, pero al editarlo es un string, por eso se hace la distinción entre ActorCreacionDTO y ActorEdicionDTO.
    foto?:string;
    orden?: number; 
}
