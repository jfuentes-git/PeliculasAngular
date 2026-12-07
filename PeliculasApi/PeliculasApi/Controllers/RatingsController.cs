using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasApi.Servicios;
using System.Net;

namespace PeliculasApi.Controllers
{

    [ApiController]
    [Route("api/rating")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]
    public class RatingsController : ControllerBase
    {

        private readonly ApplicationDbContext _context;
        private readonly IServicioUsuarios _servicioUsuarios;
        private readonly IMapper _mapper;

        public RatingsController(ApplicationDbContext context , IServicioUsuarios servicioUsuarios , IMapper mapper)
        {
            this._context = context;
            this._servicioUsuarios = servicioUsuarios;
            this._mapper = mapper;
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] RatingCreacionDTO ratingCreacionDTO)
        {

            var usuarioId =  await _servicioUsuarios.ObtenerUsuarioId();   
            
            var ratingActual = await _context.RatingPeliculas.FirstOrDefaultAsync(x => x.PeliculaId == ratingCreacionDTO.PeliculaId
            && x.UsuarioId == usuarioId);

            if (ratingActual is null)
            {
                var rating = new Rating()
                {
                    PeliculaId = ratingCreacionDTO.PeliculaId,
                    Puntuacion = ratingCreacionDTO.Puntuacion,
                    UsuarioId =  usuarioId

                };

                   _context.RatingPeliculas.Add(rating!);
            }
            else
            {

                  ratingActual.Puntuacion = ratingCreacionDTO.Puntuacion;
            }

                  await _context.SaveChangesAsync();
                  return NoContent();
        }   
    }
}
