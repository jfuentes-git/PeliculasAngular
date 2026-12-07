using Microsoft.EntityFrameworkCore;
using PeliculasApi.Entidades;
using PeliculasApi.Validaciones;
using System.ComponentModel.DataAnnotations;

namespace PeliculasApi.DTOs
{
    public class  ActorDTO : IId
    {

        public int Id { get; set; }
        [Required]
        [StringLength(150)]
        [PrimeraLetraMayusculaAttribute]
        public required string Nombre { get; set; }
        public DateTime FechaNacimiento { get; set; }
        [Unicode(false)]
        public string? Foto { get; set; }

    }
}
