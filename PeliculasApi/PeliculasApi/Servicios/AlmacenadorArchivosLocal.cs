
using Microsoft.AspNetCore.Hosting.Server;

namespace PeliculasApi.Servicios
{
    public class AlmacenadorArchivosLocal : IAlmacenadorArchivos
    {
        private readonly IWebHostEnvironment _env;
        private readonly IHttpContextAccessor _httpContextAccesor;

        public AlmacenadorArchivosLocal(IWebHostEnvironment env, IHttpContextAccessor httpContextAccessor)
        {
            this._env = env;
            this._httpContextAccesor = httpContextAccessor;
        }
        public async Task<string> Almacenar(string contenedor, IFormFile archivo)
        {

            var extension = Path.GetExtension(archivo.FileName);
            var nombreArchivo = $"{Guid.NewGuid()}{extension}";
            string folder = Path.Combine(_env.WebRootPath, contenedor);


            if (!Directory.Exists(folder)) 
                 Directory.CreateDirectory(folder);

                
            string ruta = Path.Combine(folder,nombreArchivo);

            using (var ms = new MemoryStream())
            {

                await archivo.CopyToAsync(ms);
                var contenido = ms.ToArray();
                await File.WriteAllBytesAsync(ruta,contenido);
            }


            HttpRequest request = _httpContextAccesor.HttpContext!.Request!;

            //var url = $"{request.Scheme}://{request.Host}";

            //var urlArchivo = Path.Combine(url,contenedor,nombreArchivo).Replace("\\","/");

            var urlArchivo = $"/{contenedor}/{nombreArchivo}";

            return  urlArchivo;


        }

         public Task Borrar(string? ruta, string contenedor)
        {
            if (string.IsNullOrWhiteSpace(ruta))
                  return Task.CompletedTask;


            var nombreArchivo = Path.GetFileName(ruta);
            var DirectorioArchivo = Path.Combine(_env.WebRootPath, contenedor, nombreArchivo);


            if (File.Exists(DirectorioArchivo))
                File.Delete(DirectorioArchivo);

            return Task.CompletedTask;


        }
    }


}
