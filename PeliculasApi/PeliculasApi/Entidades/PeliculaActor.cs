using System.ComponentModel.DataAnnotations;

namespace PeliculasApi.Entidades
{
    public class PeliculaActor
    {

        public int PeliculaId { get; set; }
        public int ActorId { get; set; }

        [StringLength(300)]
        public required string Personaje { get; set; }
        public int Orden { get; set; }

        public Pelicula? Pelicula { get; set; } = null;
        public Actor? Actor { get; set; } = null;

    }

}
