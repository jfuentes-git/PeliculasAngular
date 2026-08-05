import { HttpParams } from "@angular/common/http";

export function construirQueryParams(obj: any): HttpParams {

let queryparams = new HttpParams();

if(obj == null)
    return queryparams;

for(let propiedad in obj){

if(obj.hasOwnProperty(propiedad)){

let value = obj[propiedad];

if (value === null || value === undefined) 
    continue;

         queryparams = queryparams.append(propiedad, value.toString());

   }
}

return queryparams;

}
