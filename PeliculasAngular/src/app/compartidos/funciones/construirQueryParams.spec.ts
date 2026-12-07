
import { HttpParams } from '@angular/common/http';
import { PaginacionDTO } from '../modelos/PaginacionDTO';
import { construirQueryParams } from './construirQueryParams';


describe ('extraerErrores',()=>
{
    it("Debe deveolver una cadena con los parametros concatenados con? y los posteriores &.", ()=>
    {
  
       //Preparacion    
        var intput : PaginacionDTO = 
        {
            Pagina : 1,
            RecorsPorPagina: 10

        };

        //Prueba
        const resultado = construirQueryParams(intput);


        //Verificación    
        let queryparams = new HttpParams();
        queryparams = queryparams.append("Pagina",1)
        queryparams = queryparams.append("RecorsPorPagina",10)


        expect(resultado.toString()).toEqual(queryparams.toString());
        console.log(resultado.toString());

    })
})

describe ('extraerErrores',()=>
{
    it("Debe deveolver un objeto queyParams vacío si le enviamos un valor null", ()=>
    {
  
       //Preparacion 
        let intput : string | null = null;

        //Prueba
        const resultado = construirQueryParams(intput);

        //Verificación
        let queryparams = new HttpParams();

        expect(resultado).toEqual(queryparams);
        
        console.log(resultado.toString());

    })
})
