using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Servicios;
using PeliculasApi.Utilidades;

namespace PeliculasApi.Controllers
{
    [Route("api/peliculas")]
    [ApiController]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]

    public class PeliculasController : CustomBaseController
    {

        private new const string cacheTag = "peliculas";
        public IAlmacenadorArchivos _almacenadorArchivos { get; }
        public IServicioUsuarios _servicioUsuarios { get; }

        private readonly string contenedor = "peliculas";


        public PeliculasController(ApplicationDbContext contexto, IMapper mapper,
            IOutputCacheStore outputCacheStore, IConfiguration configuracion, IAlmacenadorArchivos almacenadorArchivos , IServicioUsuarios servicioUsuarios)
        : base(contexto, mapper, outputCacheStore, cacheTag)
        {
            this._almacenadorArchivos = almacenadorArchivos;
            this._servicioUsuarios = servicioUsuarios;
        }

        [HttpGet("landing")]
        [OutputCache(Tags = [cacheTag])]
        [AllowAnonymous]
        public async Task<ActionResult<LandingPageDTO>> Get()
        {

            var top = 6;
            var hoy = DateTime.Today;

            List<PeliculaDTO> PeliculasProximosEstrenos =
                 await _contexto.Peliculas.Where(p => p.FechaLanzamiento > hoy && !p.PeliculasCines.Any())
                                          .OrderBy(p => p.FechaLanzamiento)
                                          .Take(top)
                                          .ProjectTo<PeliculaDTO>(_mapper.ConfigurationProvider)
                                          .ToListAsync();

            List<PeliculaDTO> peliculasEnCines =
                 await _contexto.Peliculas.Where(p => p.PeliculasCines.Any() && p.FechaLanzamiento <= hoy)
                                          .OrderBy(p => p.FechaLanzamiento)
                                          .Take(top)
                                          .ProjectTo<PeliculaDTO>(_mapper.ConfigurationProvider)
                                          .ToListAsync();

            var resultado = new LandingPageDTO()
            {
                EnCines = peliculasEnCines,
                ProximosEstrenos = PeliculasProximosEstrenos
            };


            return resultado;

        }

        [HttpGet("{id:int}", Name = "ObtenerPeliculaPorId")]
        [AllowAnonymous]

        //[OutputCache(Tags = [cacheTag])]
        public async Task<ActionResult<PeliculaDetallesDTO?>> Get(int id)
        {

            var pelicula = await _contexto.Peliculas.ProjectTo<PeliculaDetallesDTO>(_mapper.ConfigurationProvider)
                            .FirstOrDefaultAsync(x => x.Id == id);

            if (pelicula is null)
                return NotFound("No se encontro la pelicula requerida.");

            var promedioVoto = 0.0;

            var usuarioVoto = 0;    


            if(await _contexto.RatingPeliculas.AnyAsync(r=>r.PeliculaId == id))
            {
                promedioVoto = await _contexto.RatingPeliculas.Where(x => x.PeliculaId == id).AverageAsync(x => x.Puntuacion); 

                if(HttpContext.User.Identity!.IsAuthenticated)
                {

                    var usuarioId = await _servicioUsuarios.ObtenerUsuarioId();
                    var ratingDB = await _contexto.RatingPeliculas.FirstOrDefaultAsync(x => x.PeliculaId == id && x.UsuarioId == usuarioId);
                    usuarioVoto = ratingDB?.Puntuacion ?? 0;
                
                }
            }


            pelicula.PromedioVoto = promedioVoto;
            pelicula.VotoUsuario = usuarioVoto;

            return pelicula;


        }

        [HttpGet("filtrar")]
        [OutputCache(Tags = [cacheTag])]
        [AllowAnonymous]
        public async Task<ActionResult<List<PeliculaDTO>?>> Filtrar([FromQuery] PeliculasFiltrarDTO peliculasFiltrarDTO)
        {

            var peliculaQueryable = _contexto.Peliculas.AsQueryable();


            if (!await peliculaQueryable.AnyAsync())
                return NotFound("No se encontro alguna película.");


            if (!string.IsNullOrWhiteSpace(peliculasFiltrarDTO.Titulo))
                peliculaQueryable = peliculaQueryable.Where(p => p.Titulo.Contains(peliculasFiltrarDTO.Titulo));


            if (peliculasFiltrarDTO.EnCines)
                peliculaQueryable = peliculaQueryable.Where(p => p.PeliculasCines.Any());


            if (peliculasFiltrarDTO.ProximosEstrenos)
            {
                var hoy = DateTime.Today;
                peliculaQueryable = peliculaQueryable.Where(p => p.FechaLanzamiento > hoy);
            }


            if (peliculasFiltrarDTO.GeneroId != 0)
                peliculaQueryable = peliculaQueryable.Where(p => p.PeliculasGeneros.Select(pg => pg.GeneroId).Contains(peliculasFiltrarDTO.GeneroId));


            await HttpContext.InsertarParametrosPaginacionEnCabecera(peliculaQueryable);


            var peliculas = await peliculaQueryable
                                 .OrderBy(p=>p.Titulo)
                                 .Paginar(peliculasFiltrarDTO.Paginacion)
                                 .ProjectTo<PeliculaDTO>(_mapper.ConfigurationProvider).ToListAsync();
                
            return peliculas;

        }


        //Para cargar los datos de generos y cines al crear una Película
        [HttpGet("PostGet")]
        public async Task<ActionResult<PeliculasPostGetDTO>> PostGet()
        {

            var Generos = await _contexto.Generos.ProjectTo<GeneroDTO>(_mapper.ConfigurationProvider).ToListAsync();
            var Cines = await _contexto.Cines.ProjectTo<CineDTO>(_mapper.ConfigurationProvider).ToListAsync();

            var PelculasPostGetDTO = new PeliculasPostGetDTO()
            {
                Generos = Generos,
                Cines = Cines
            };

            return PelculasPostGetDTO;

        }

        //Para cargar los datos al editar una pelicula.
        [HttpGet("PutGet/{id:int}")]
        public async Task<ActionResult<PeliculasPutGetDTO>> PutGet(int id)
        {


            var Pelicula = await _contexto.Peliculas.ProjectTo<PeliculaDetallesDTO>(_mapper.ConfigurationProvider)
                                                    .FirstOrDefaultAsync(x => x.Id == id);


            if (Pelicula is null)
                return NotFound("No se encontro la pelicula requerida.");


            var generosSeleccionadosIds = Pelicula.Generos.Select(x => x.Id).ToList();
            var generosNoSeleccionados = await _contexto.Generos
                                               .Where(g => !generosSeleccionadosIds.Contains(g.Id))
                                               .ProjectTo<GeneroDTO>(_mapper.ConfigurationProvider)
                                               .ToListAsync();



            var cinesSeleccionadosIds = Pelicula.Cines.Select(x => x.Id).ToList();
            var cinesNoSeleccionados = await _contexto.Cines
                                               .Where(c => !cinesSeleccionadosIds.Contains(c.Id))
                                               .ProjectTo<CineDTO>(_mapper.ConfigurationProvider)
                                               .ToListAsync();


            var respuesta = new PeliculasPutGetDTO()
            {
                Pelicula = Pelicula,
                GenerosSeleccionados = Pelicula.Generos,
                GenerosNoSeleccionados = generosNoSeleccionados,
                CinesSeleccionados = Pelicula.Cines,
                CinesNoSeleccionados = cinesNoSeleccionados,
                Actores = Pelicula.Actores
            };


            return respuesta;

        }

        [HttpPost]
        //[Consumes("multipart/form-data")]
        public async Task<IActionResult> Post([FromForm] PeliculaCreacionDTO PeliculaCreacionDTO)
        {

            try
            {

                var pelicula = _mapper.Map<Pelicula>(PeliculaCreacionDTO);

                if (PeliculaCreacionDTO.Poster is not null)
                {
                    var url = await _almacenadorArchivos.Almacenar(contenedor, PeliculaCreacionDTO.Poster);
                    pelicula.Poster = url;
                }

                AsignarOrdenActores(pelicula);
                _contexto.Add(pelicula);

                await _contexto.SaveChangesAsync();
                await _outputCacheStore.EvictByTagAsync(cacheTag, default);

                var peliculaDto = _mapper.Map<PeliculaDTO>(pelicula);

                return CreatedAtRoute("ObtenerPeliculaPorId", new { id = pelicula.Id }, peliculaDto);

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }

        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Put(int id, [FromForm] PeliculaCreacionDTO peliculaCreacionDTO)
        {


            var pelicula = await _contexto.Peliculas
                            .Include(p => p.PeliculasActores)
                            .Include(p => p.PeliculasCines)
                            .Include(p => p.PeliculasGeneros)
                            .FirstOrDefaultAsync(x => x.Id == id);
                           
            if(pelicula is null)
            {
                return NotFound();
            }


             _mapper.Map(peliculaCreacionDTO ,pelicula);


            if (peliculaCreacionDTO.Poster is not null)
            {
                var url = await _almacenadorArchivos.Almacenar(contenedor, peliculaCreacionDTO.Poster);
                pelicula.Poster = url;
            }

            AsignarOrdenActores(pelicula);

            await _contexto.SaveChangesAsync();
            await _outputCacheStore.EvictByTagAsync(cacheTag, default);

            return NoContent();

        }

        [HttpDelete("{id:int}")]
        [AllowAnonymous]
        public async Task<IActionResult> Delete(int id)
        {
            return await Delete<Pelicula>(id);
        }

        private void AsignarOrdenActores(Pelicula pelicula)
        {
            if (pelicula is not null)
            {
                for (int i = 0; i < pelicula.PeliculasActores.Count; i++)
                {
                        pelicula.PeliculasActores[i].Orden = i + 1;
                }
            }
        }
    }
}
