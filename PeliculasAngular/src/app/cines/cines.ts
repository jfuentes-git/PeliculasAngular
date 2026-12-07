export interface CineEdicionDTO
{
    id: number;
    nombre: string;
    latitud : number;
    longitud : number;
    
}

export interface CineCreacionDTO
{
    nombre: string;
    latitud : number;
    longitud : number;
    generosIds?: number[];
}

