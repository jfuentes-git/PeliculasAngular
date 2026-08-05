using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Utilidades;
using System.Threading.Tasks;

namespace PeliculasApi.Controllers
{

    [ApiController]
    [Route("api/generos")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]
    public class GenerosController : CustomBaseController 
    {
     
        private new const string cacheTag = "generos";

        public GenerosController(IOutputCacheStore outputCacheStore, IConfiguration configuracion, ApplicationDbContext contexto, IMapper mapper) 
            : base(contexto, mapper, outputCacheStore, cacheTag)
        {
        }


        //Generos Index - Listado
        [HttpGet()]
        [HttpGet("obtenertodos")] //api/generos/obtenerTodos
        [OutputCache(Tags = [cacheTag])]    
        public async Task<List<GeneroDTO>> Get([FromQuery] PaginacionDTO Paginacion)
        {
            return await Get<Genero, GeneroDTO, string>(Paginacion, ordenarPor: x => x.Nombre);
        }

        //Filtro Peliculas 
        [HttpGet("todos")] //api/generos/todos
        [OutputCache(Tags = [cacheTag])]
        [AllowAnonymous]
        public async Task<ActionResult<List<GeneroDTO>>> Get()
        {   
            return await Get<Genero, GeneroDTO,string>(ordenarPor: g => g.Nombre);
        }

        [HttpGet("{id:int}", Name = "ObtenerGeneroPorId")] //api/generos/500
        [OutputCache(Tags = [cacheTag])]
        public async Task<ActionResult<GeneroDTO?>> Get(int id)
        {

            return await Get<Genero, GeneroDTO>(id);
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] GeneroCreacionDTO generoDTO)
        {

            return await Post<GeneroCreacionDTO, Genero, GeneroDTO>(generoDTO, "ObtenerGeneroPorId");

        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Put(int id, [FromBody] GeneroCreacionDTO generoEdicionDTO)
        {

            return await Put<GeneroCreacionDTO, Genero,GeneroDTO>(id, generoEdicionDTO, "ObtenerGeneroPorId");

        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {

            return await Delete<Genero>(id);

        }

    }
}
