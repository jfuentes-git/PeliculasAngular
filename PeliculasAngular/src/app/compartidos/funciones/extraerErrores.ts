import { ErroresRespuestaAPI } from "./Errores";
import { IdentityError } from "./errores/IdentityError";

export function extraerErrores(errorResponse: any): ErroresRespuestaAPI[] {

  const resultado: ErroresRespuestaAPI[] = [];

  // Caso 1: errores de validación .NET
  if (errorResponse?.error?.errors)
 {
    const errores = errorResponse.error.errors as Record<string, string[]>;
     
    Object.entries(errores).forEach(([campo, erroresCampo]) => {
                     resultado.push({ campo: campo, errores: erroresCampo });
    });
    return resultado;
  }

  // Caso 2: lista de IdentityError
  if (Array.isArray(errorResponse?.error)) {

  let errores: string[] = errorResponse.error
       .map((error: IdentityError) => error.description).filter((descripcion: string) => !!descripcion);

    if (errores.length > 0) {
          resultado.push({campo:'', errores });

      return resultado;
      
    }
  }

  // Caso 3: mensaje simple del backend
  if (typeof errorResponse?.error === 'string') {
    resultado.push({campo: '', errores: [errorResponse.error]
    });

    return resultado;
  }

  // Caso 4: Error de JavaScript
  if (errorResponse instanceof Error) {
    resultado.push({campo: '', errores: [errorResponse.message]});

    return resultado;
  }

  return resultado;
}