using Microsoft.EntityFrameworkCore;
using PeliculasApi.Entidades;
using System.ComponentModel.DataAnnotations;

namespace PeliculasApi.DTOs
{
    public class PeliculaDTO : IId
    {
        public int Id { get; set; }
        public required string Titulo { get; set; }
        public string? Trailer { get; set; }
        public DateTime FechaLanzamiento { get; set; }
        public string? Poster { get; set; }
        public double PromedioVoto { get; set; }
        public int VotoUsuario { get; set; }

    }
}
