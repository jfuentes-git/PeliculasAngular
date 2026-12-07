
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using NetTopologySuite;
using PeliculasApi;
using PeliculasApi.Utilidades;

namespace PeliculasAPIPruebas.Helpers
{
    public class BasePruebas
    {
        protected ApplicationDbContext ConstruirContext(string nombreDB)
        {
            var opciones = new DbContextOptionsBuilder<ApplicationDbContext>().UseInMemoryDatabase(nombreDB).Options;

            var dbContexto = new ApplicationDbContext(opciones);

            return dbContexto;
        }


        protected IMapper ConfigurarAutomapper()
        {
            var geometryFactory = NtsGeometryServices.Instance.CreateGeometryFactory(srid: 4326);

            var configExpression = new MapperConfigurationExpression();
            configExpression.AddProfile(new AutomapperProfiles(geometryFactory));

            ILoggerFactory loggerFactory = LoggerFactory.Create(builder => { });

            var config = new MapperConfiguration(configExpression, loggerFactory);
            return config.CreateMapper();
        }

    }
}
