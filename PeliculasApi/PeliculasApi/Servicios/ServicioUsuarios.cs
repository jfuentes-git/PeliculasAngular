using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace PeliculasApi.Servicios
{
    public class ServicioUsuarios : IServicioUsuarios
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public ServicioUsuarios(IHttpContextAccessor httpContextAccessor)
        {
            this._httpContextAccessor = httpContextAccessor;
        }

        public Task<string> ObtenerUsuarioId()
        {
            var usuarioId =  _httpContextAccessor.HttpContext!.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            return Task.FromResult(usuarioId!);

        }
    }
}
