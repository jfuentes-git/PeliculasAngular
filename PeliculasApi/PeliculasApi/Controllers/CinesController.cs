using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Servicios;

namespace PeliculasApi.Controllers
{

    [Route("api/cines")]
    [ApiController]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]
    public class CinesController : CustomBaseController
    {
     
        private new const string cacheTag = "cines";

        public CinesController(ApplicationDbContext contexto, IMapper mapper,IOutputCacheStore outputCacheStore, IConfiguration configuracion)
            : base(contexto, mapper, outputCacheStore, cacheTag)
        {
       
        }

        [HttpGet()]
        [HttpGet("obtenertodos")]
        [OutputCache(Tags = [cacheTag])]
        public async Task<List<CineDTO>> Get([FromQuery] PaginacionDTO Paginacion)
        {

                 return await Get<Cine, CineDTO, string>(Paginacion, ordenarPor: x => x.Nombre);

        }

        [HttpGet("{id:int}", Name = "ObtenerCinePorId")]
        [OutputCache(Tags = [cacheTag])]
        public async Task<ActionResult<CineDTO?>> Get(int id)
        {

                 return await Get<Cine, CineDTO>(id);

        }


        [HttpPost]
        public async Task<IActionResult> Post([FromBody] CineCreacionDTO cineDTO)
        {
                 return await Post<CineCreacionDTO, Cine, CineDTO>(cineDTO, "ObtenerCinePorId");
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Put(int id, [FromBody] CineCreacionDTO cineEdicionDTO)
        {
            return await Put<CineCreacionDTO, Cine, CineDTO>(id, cineEdicionDTO, "ObtenerCinePorId");
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
                return await Delete<Cine>(id);
        }

    }

}
