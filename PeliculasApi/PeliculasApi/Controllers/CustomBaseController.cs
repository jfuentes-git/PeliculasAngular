using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Utilidades;
using System.Linq.Expressions;

namespace PeliculasApi.Controllers
{
    public class CustomBaseController : ControllerBase
    {
        protected readonly IOutputCacheStore _outputCacheStore;

        protected readonly string cacheTag;
        public ApplicationDbContext _contexto { get; }
        public IMapper _mapper { get; }

        public CustomBaseController(ApplicationDbContext context , IMapper mapper , IOutputCacheStore outputCacheStore , string cacheTag)
        {
            _contexto = context;
            _mapper = mapper;
            _outputCacheStore = outputCacheStore;
            this.cacheTag = cacheTag;
        }

        protected async Task<List<TDTO>> Get<TEndidad, TDTO, TPropiedad>(
                               PaginacionDTO Paginacion, Expression<Func<TEndidad, TPropiedad>> ordenarPor) where TEndidad : class
        {

            var queryable = _contexto.Set<TEndidad>().AsQueryable();

            await HttpContext.InsertarParametrosPaginacionEnCabecera(queryable);

            var endidadDTO = await
                              queryable
                             .OrderBy(ordenarPor)
                             .Paginar<TEndidad>(Paginacion)
                             .ProjectTo<TDTO>(_mapper.ConfigurationProvider)
                             .ToListAsync();

            return endidadDTO;

        }

        protected async Task<List<TDTO>> Get<TEndidad, TDTO , TPropiedad>
                                                (Expression<Func<TEndidad, TPropiedad>> ordenarPor) where TEndidad : class
        {

            var queryable = _contexto.Set<TEndidad>().AsQueryable();

            var endidadDTO =  await queryable.OrderBy(ordenarPor)
                              .ProjectTo<TDTO>(_mapper.ConfigurationProvider).ToListAsync();

            return endidadDTO;

        }

        protected async Task<ActionResult<TDTO?>> Get<TEndidad, TDTO>(int id) where TEndidad  : class where TDTO : class , IId
        {

            var entdidadDTO = await _contexto.Set<TEndidad>()
                .ProjectTo<TDTO>(_mapper.ConfigurationProvider)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (entdidadDTO is null)
                return NotFound("No se encontro el genero requerido.");

            return entdidadDTO;

        }

        protected async Task<IActionResult> Post<TCreacionDTO,TEntidad, TDTO> 
            (TCreacionDTO creacionDTO , string nombreRuta) where TEntidad : class, IId
        {

            var entidad = _mapper.Map<TEntidad>(creacionDTO);
            _contexto.Add(entidad);
            await _contexto.SaveChangesAsync();
            await _outputCacheStore.EvictByTagAsync(cacheTag, default);
            var entidadDTO = _mapper.Map<TDTO>(entidad);

            return CreatedAtRoute(nombreRuta, new { id = entidad.Id },entidadDTO);

        }
        protected async Task<IActionResult> Put<TEdicionDTO,TEntidad,TDTO>(int id, TEdicionDTO entidadEdicionDTO, string nombreRuta) where TEntidad :class, IId
        {

            var entdidadBD = await _contexto.Set<TEntidad>().FirstOrDefaultAsync(x => x.Id == id);

            if (entdidadBD is null)
            {
                return NotFound();
            }

            _mapper.Map(entidadEdicionDTO, entdidadBD);

            await _contexto.SaveChangesAsync();

            await _outputCacheStore.EvictByTagAsync(cacheTag, default);

            var entidadDTO = _mapper.Map<TDTO>(entdidadBD);

            return CreatedAtRoute(nombreRuta, new { id = entdidadBD.Id }, entidadDTO);

        }

         protected async Task<IActionResult> Delete<TEndidad>(int id) where TEndidad: class, IId
         {

            var registrosBorrados = await _contexto.Set<TEndidad>().Where(x => x.Id == id).ExecuteDeleteAsync();

            if (registrosBorrados == 0)
                return NotFound("No se encontro el genero requerido.");

            await _outputCacheStore.EvictByTagAsync(cacheTag, default);

            return NoContent();

         }
    }
}
