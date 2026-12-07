using System.Reflection.Metadata.Ecma335;

namespace PeliculasApi.Servicios
{
    public interface IAlmacenadorArchivos
    {

        public Task<string> Almacenar(string contenedor, IFormFile archivo);
        public Task Borrar(string? ruta, string contenedor);
        public async Task<string> Editar(string ruta, string contenedor, IFormFile archivo)
        {

            await Borrar(ruta, contenedor);
            
            return await Almacenar(contenedor, archivo);

        }
           
    }
}
