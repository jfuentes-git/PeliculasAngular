
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { ErroresRespuestaAPI } from "../funciones/Errores";

//Error desde Api para validaciones de campos
describe ('extraerErrores',()=>
{
    it("Debe deveolver un arreglo de errores no vacío si existen errores de validación.", ()=>
    {
  
        //Preparacion
        const input1 = 
        {
            error:{
                errors:{
                    nombre:["Debe colocar el nombre","La primera letra debe ser mayuscula"],
                    edad:["Debe colocar la edad"]
                }
            }
        };
        //Prueba
        const resultado = extraerErrores(input1);

        var Error : ErroresRespuestaAPI[]=
        [
          { campo:"nombre",errores:["Debe colocar el nombre","La primera letra debe ser mayuscula"]},
          { campo:"edad",errores:["Debe colocar la edad"]}
        ];
      
        //Verificación
        expect(resultado).toEqual(Error);

    })
})


//Error desde Api en Logueos o Registros de Usuarios
describe ('extraerErrores',()=>
{
    it("Debe deveolver un arreglo de errores no vacío si existen errores del tipo IdentityError", ()=>
    {
  
        //Preparacion
        const input2 =
        {
                error:
            [
                { 
                    code: null,
                    Description:"Error al registrar usuario1"
                },
                {
                    code: null,
                    Description:"Error al registrar usuario2"
                }
            ]
        };
        //Prueba
        const resultado = extraerErrores(input2);

        var Error : ErroresRespuestaAPI[] =
        [
            {campo:'',errores:["Error al registrar usuario1","Error al registrar usuario2"]},
        ];
      
        //Verificación
        expect(resultado).toEqual(Error);

    })
})

//Error desde Api en Logueos o Registros de Usuarios
describe ('extraerErrores',()=>
{
    it("Debe deveolver un arreglo de errores no vacío si existen errores del tipo string", ()=>
    {
        //Preparación
        const input3 =
        {
            error: "Usuario no encontrado"
        };

        //Prueba
        const resultado = extraerErrores(input3);

        var Error : ErroresRespuestaAPI[] =
        [
            {campo:'', errores:["Usuario no encontrado"]},
        ];
      
        //Verificación
        expect(resultado).toEqual(Error);

    })
})