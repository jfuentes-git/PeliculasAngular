using AutoMapper;
using Microsoft.AspNetCore.Identity;
using NetTopologySuite.Geometries;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;

namespace PeliculasApi.Utilidades
{
    public class AutomapperProfiles:Profile
    {
        public AutomapperProfiles(GeometryFactory geometryFactory)
        {

            ConfigurarMapeoGeneros();
            ConfigurarMapeoActores();
            ConfigurarMapeoCines(geometryFactory);
            ConfigurarMapeoPeliculas();
            ConfiguraMapeoUsuarios();

        }

        private void ConfigurarMapeoPeliculas()
        {

            CreateMap<PeliculaCreacionDTO, Pelicula>()

           .ForMember(pelicula => pelicula.Poster, dto => dto.Ignore())

           .ForMember(pelicula => pelicula.PeliculasGeneros, dto => dto.MapFrom(dto => dto.GenerosIds!
           .Select(id => new PeliculaGenero { GeneroId = id })))
           
           .ForMember(pelicula => pelicula.PeliculasCines, dto => dto.MapFrom(dto => dto.CinesIds!
           .Select(id => new PeliculaCine { CineId = id } )))             
 
           .ForMember(pelicula => pelicula.PeliculasActores, dto => dto.MapFrom(dto => dto.Actores!
           .Select(dtoActor => new PeliculaActor { ActorId = dtoActor.Id , Personaje = dtoActor.Personaje })));

            CreateMap<Pelicula, PeliculaDTO>();
            CreateMap<Pelicula, PeliculaDetallesDTO>()

               .ForMember(dto => dto.Generos, entidad => entidad.MapFrom(PeliculaGenero => PeliculaGenero.PeliculasGeneros
               .Select(Genero => new GeneroDTO { Id = Genero.GeneroId , Nombre = Genero.Genero!.Nombre })))   

               .ForMember(dto => dto.Cines, entidad => entidad.MapFrom(PeliculaCine => PeliculaCine.PeliculasCines
               .Select(Cine => new CineDTO { Id = Cine.CineId, Nombre = Cine.Cine!.Nombre , Latitud = Cine.Cine.Ubicacion.Y, Longitud = Cine.Cine.Ubicacion.X })))
                 
               .ForMember(dto => dto.Actores, entidad => entidad.MapFrom(PeliculaActor => PeliculaActor.PeliculasActores.OrderBy(x=>x.Orden)
               .Select(Actor => 
                       new PeliculaActorDTO { Id = Actor.ActorId, Nombre = Actor.Actor!.Nombre, Foto = Actor.Actor.Foto, Personaje = Actor.Personaje , Orden = Actor.Orden})));
        }

        private void ConfigurarMapeoCines(GeometryFactory geometryFactory)
        {

            CreateMap<Cine,CineDTO>()
                .ForMember(dto => dto.Latitud, config => config.MapFrom(cine => cine.Ubicacion.Y))
                   .ForMember(dto => dto.Longitud, config => config.MapFrom(cine => cine.Ubicacion.X));


            CreateMap<CineCreacionDTO, Cine>()
                .ForMember(cine => cine.Ubicacion, config => config
                      .MapFrom(cinedto => geometryFactory.CreatePoint(new Coordinate(cinedto.Longitud,cinedto.Latitud))));

        }

        private void ConfigurarMapeoGeneros()
        {

            CreateMap<Genero, GeneroDTO>().ReverseMap();
            CreateMap<GeneroCreacionDTO, Genero>();


        }

        private void ConfigurarMapeoActores()
        {

            CreateMap<Actor, ActorDTO>().ReverseMap();

            CreateMap<ActorCreacionDTO, Actor>().ForMember(actor => actor.Foto, actorDTO => actorDTO.Ignore());

            CreateMap<Actor, PeliculaActorDTO>()
                          .ForMember(actorDTO => actorDTO.Personaje, actor => actor.Ignore());



        }

        private void ConfiguraMapeoRating()
        {
            CreateMap<RatingCreacionDTO, Rating>().ForMember(dest => dest.PeliculaId, dto => dto.Ignore())
                                                  .ForMember(dest => dest.UsuarioId, dto => dto.Ignore())
                                                  .ForMember(dest => dest.Puntuacion, dto => dto.MapFrom(opt => opt.Puntuacion));
        }

        private void ConfiguraMapeoUsuarios()
        {
            CreateMap<IdentityUser, UsuarioDTO>();

        }

    }
}
