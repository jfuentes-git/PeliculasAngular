import { PaginacionDTO } from "../../compartidos/modelos/PaginacionDTO";


export interface FiltroPeliculas
{
   titulo: string;
   generoId: number;
   proximosEstrenos:boolean;
   enCines: boolean;

   Pagina?: number;
   RecordsPorPagina?:number;
}


