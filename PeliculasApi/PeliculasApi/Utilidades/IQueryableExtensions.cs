using PeliculasApi.DTOs;

namespace PeliculasApi.Utilidades
{
    public static class IQueryableExtensions
    {

        public static IQueryable<T> Paginar<T>(this IQueryable<T> queryable , PaginacionDTO Paginacion) 
        {

            return queryable
                           .Skip((Paginacion.Pagina - 1) * Paginacion.RecorsPorPagina)
                           .Take(Paginacion.RecorsPorPagina);

        }
    }
}
