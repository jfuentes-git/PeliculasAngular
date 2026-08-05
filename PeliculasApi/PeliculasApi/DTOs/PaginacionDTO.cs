using System.ComponentModel.DataAnnotations;
using System.Diagnostics;

namespace PeliculasApi.DTOs
{
    public class PaginacionDTO
    {
        public int Pagina { get; set; } = 1;

        [DebuggerBrowsable(DebuggerBrowsableState.Never)]
        private int _recordsPorPAgina { get; set; } = 5;

        [DebuggerBrowsable(DebuggerBrowsableState.Never)]
        private readonly int cantidadMaximaRecordsPorPagina = 50;

        //[Range(5, 50, ErrorMessage = "El rago debe de ser entre 10 y 50")]
        public int RecorsPorPagina {

            get => _recordsPorPAgina;
            set => _recordsPorPAgina = (value > cantidadMaximaRecordsPorPagina? cantidadMaximaRecordsPorPagina: (value < 0 ? Pagina  : value));   
        
        }

    }
}
