using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.Extensions.Configuration;
using NSubstitute;
using PeliculasApi.Controllers;
using PeliculasApi.DTOs;
using PeliculasApi.Entidades;
using PeliculasAPIPruebas.Helpers;


namespace PeliculasAPIPruebas.Pruebas.Controllers
{
    [TestClass]
    public sealed class GenerosControllerPruebas : BasePruebas
    {
        [TestMethod]
        public async Task Get_DevuelveTodosLosGeneros()
        {

            //Preparacion

            var nombreDB = Guid.NewGuid().ToString();
            var contexto = ConstruirContext(nombreDB);
            var mapper = ConfigurarAutomapper();

            IOutputCacheStore outputCacheStore = null!; // Inicializa con null o un objeto simulado si es necesario
            IConfiguration configuracion = null!;

            contexto.Generos.Add(new Genero() { Nombre = "Género 1"});
            contexto.Generos.Add(new Genero() { Nombre = "Género 2" });

            await contexto.SaveChangesAsync();


            var contexto2 = ConstruirContext(nombreDB);
            var controller = new GenerosController(outputCacheStore, configuracion, contexto2, mapper);

            //Prueba

            var respuesta = await controller.Get();

            //Verificacion.

            Assert.AreEqual(expected: 2,actual: respuesta.Value!.Count());

        }

        [TestMethod]
        public async Task Get_DebeDevolver404_CuandoGeneroConIdNoExiste()
        {

            //Preparacion

            var nombreDB = Guid.NewGuid().ToString();
            var contexto = ConstruirContext(nombreDB);
            var mapper = ConfigurarAutomapper();
            IOutputCacheStore outputCacheStore = null!; // Inicializa con null o un objeto simulado si es necesario
            IConfiguration configuracion = null!;

            var controller = new GenerosController(outputCacheStore, configuracion, contexto, mapper);

            var id = 1;

            //Prueba
            var respuesta = await controller.Get(id);

            //Verificacion.
            var resultado = respuesta.Result as NotFoundObjectResult;

            Assert.IsNotNull(resultado);
            Assert.AreEqual(expected: 404, actual: resultado!.StatusCode);

        }

        [TestMethod]
        public async Task Get_DebeDevolverGeneroCorrecto_CuandoGeneroConIdExiste()
        {

            //Preparacion

            var nombreDB = Guid.NewGuid().ToString();
            var contexto = ConstruirContext(nombreDB);
            var mapper = ConfigurarAutomapper();
            IOutputCacheStore outputCacheStore = null!; // Inicializa con null o un objeto simulado si es necesario
            IConfiguration configuracion = null!;

            contexto.Add(new Genero { Nombre = "Accion" });
            contexto.Add(new Genero { Nombre = "Terror" });

            await contexto.SaveChangesAsync();

            var contexto2 = ConstruirContext(nombreDB);
            var controller = new GenerosController(outputCacheStore, configuracion, contexto2, mapper);

            var id = 1;

            //Prueba

            var respuesta = await controller.Get(id);

            //Verificacion.
            Assert.AreEqual(expected: "Accion", actual: respuesta.Value!.Nombre);

        }

        [TestMethod]
        public async Task Post_DebeDevolverStatusCode201_CuandoCreoUnGenero()
        {

            //Preparacion
            var nombreDB = Guid.NewGuid().ToString();
            var contexto = ConstruirContext(nombreDB);
            var mapper = ConfigurarAutomapper();

            var outputCacheStore =  new OutputCacheStoreFalso(); // Inicializa con null o un objeto simulado si es necesario
            IConfiguration configuracion = null!;

            var generoDTO = new GeneroCreacionDTO() { Nombre = "Nuevo género" };

            var controller = new GenerosController(outputCacheStore, configuracion, contexto, mapper);
           

            //Prueba
            var respuesta = await controller.Post(generoDTO);

            //Verificacion.
            var resultado = respuesta as CreatedAtRouteResult;

            Assert.IsNotNull(resultado);

            var contexto2 = ConstruirContext(nombreDB);

            var controller2 = new GenerosController(outputCacheStore, configuracion, contexto2, mapper);

            var respuesta2 = await controller.Get();

            Assert.AreEqual(expected: "Nuevo género", actual: respuesta2.Value![0].Nombre);


        }

        [TestMethod]
        public async Task Post_DebeLlamarEvictByTagAsync_CuandoEnviamosGenero()
        {

            // Preparación
            string cacheTag = "generos";
            var nombreDB = Guid.NewGuid().ToString();
            var contexto = ConstruirContext(nombreDB);
            var mapper = ConfigurarAutomapper();

            //Un doble del IOutputCacheStore que registra si se llamó al método EvictByTagAsync
            var outputCacheStore = Substitute.For<IOutputCacheStore>();

            IConfiguration configuracion = null!;

            var generoDTO = new GeneroCreacionDTO() { Nombre = "Nuevo género" };
            var controller = new GenerosController(outputCacheStore, configuracion, contexto, mapper);

            // Prueba
            var respuesta = await controller.Post(generoDTO);

            // Verificación
            await outputCacheStore.Received(1).EvictByTagAsync(cacheTag, Arg.Any<CancellationToken>());
        }


    }
}
