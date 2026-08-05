using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Servicios;

namespace PeliculasApi.Controllers
{

    [ApiController]
    [Route("api/actores")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]
    public class ActoresController : CustomBaseController
    {

        private new const string cacheTag = "actores";
        public IAlmacenadorArchivos _almacenadorArchivos { get; }
        private readonly string contenedor = "actores";

        // GET: ActoresController
        public ActoresController(ApplicationDbContext contexto, IMapper mapper,
            IOutputCacheStore outputCacheStore, IConfiguration configuracion, IAlmacenadorArchivos almacenadorArchivos, IHostEnvironment environment)
            :base(contexto,mapper, outputCacheStore, cacheTag)
        {

            this._almacenadorArchivos = almacenadorArchivos;

        }

        [HttpGet()]
        [HttpGet("obtenertodos")]
        [OutputCache(Tags = [cacheTag])]
        public async Task<List<ActorDTO>> Get([FromQuery] PaginacionDTO Paginacion)
        {

            return await Get<Actor, ActorDTO, string>(Paginacion, ordenarPor: x => x.Nombre);
        }

        [HttpGet("{nombre}")]
        [OutputCache(Tags = [cacheTag])]
        public async Task<ActionResult<List<PeliculaActorDTO>>> Get(string nombre)
        {

             var PeliculaActorDTO = await _contexto.Actores
                                          .Where(a => a.Nombre.Contains(nombre))
                                          .ProjectTo<PeliculaActorDTO>(_mapper.ConfigurationProvider)
                                          .ToListAsync();

            return PeliculaActorDTO;
        }

        [HttpGet("{id:int}" , Name = "ObtenerActorPorId")]
        [OutputCache(Tags = [cacheTag])]
        public async Task <ActionResult<ActorDTO?>> Get(int id)
        {

            var pelicula = _contexto.PeliculasActores.Include(x=>x.Actor).Where(x=>x.PeliculaId == 1);

           return await Get<Actor,ActorDTO>(id);
        }

        [HttpPost]
        //[Consumes("multipart/form-data")]
        public async Task<IActionResult> Post([FromForm] ActorCreacionDTO ActorCreacionDTO)
        {

            var actor = _mapper.Map<Actor>(ActorCreacionDTO);
                
            if (ActorCreacionDTO.Foto is not null)
            {
                var url = await _almacenadorArchivos.Almacenar(contenedor, ActorCreacionDTO.Foto);
                actor.Foto = url;
            }


            _contexto.Add(actor);
            await _contexto.SaveChangesAsync();

            var actorDto = _mapper.Map<ActorDTO>(actor);

            await _outputCacheStore.EvictByTagAsync(cacheTag, default);

            return CreatedAtRoute("ObtenerActorPorId", new { id = actor.Id }, actorDto);

        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Put(int id, [FromForm] ActorCreacionDTO actorEdicionDTO)
        {

            var actorBD = await _contexto.Actores.FirstOrDefaultAsync(a => a.Id == id);

            if (actorBD is null)
                return NotFound("No se encontro el actor requerido.");


            var actorDB = _mapper.Map(actorEdicionDTO,actorBD);


            if (actorEdicionDTO.Foto is not null)
            {
                actorBD.Foto = await _almacenadorArchivos.Editar(actorBD.Foto!, contenedor , actorEdicionDTO.Foto);
            }


            await _contexto.SaveChangesAsync();
            await _outputCacheStore.EvictByTagAsync(cacheTag, default);
            
            return NoContent();

        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {

            var actorBD = await _contexto.Actores.FirstOrDefaultAsync(a => a.Id == id);

            if (actorBD is null)
                return NotFound("No se encontro el actor requerido.");

            if (actorBD.Foto is not null)
            {
                await _almacenadorArchivos.Borrar(actorBD.Foto!, contenedor);
            }

            return await Delete<Actor>(id);

        }
    }
}
