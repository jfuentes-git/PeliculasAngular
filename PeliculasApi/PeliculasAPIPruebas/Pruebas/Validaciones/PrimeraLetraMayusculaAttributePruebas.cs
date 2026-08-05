using PeliculasApi.Validaciones;
using System.ComponentModel.DataAnnotations;

namespace PeliculasAPIPruebas.Pruebas.Validaciones
{
    [TestClass]
    public sealed class PrimeraLetraMayusculaAttributePruebas
    {
        
        [TestMethod]
        [DataRow("")]
        public void IsValid_DebeRetornarExitoso_SiElValorEsVacio(string valor) {
        
            //Preparar
            var primeraLetraMayusculaAttribute = new PrimeraLetraMayusculaAttribute();      
            var validationConext = new ValidationContext(new object());

            //Probar
            var resultado = primeraLetraMayusculaAttribute.GetValidationResult(valor, validationConext);

            //Verificar
            Assert.AreEqual(expected:ValidationResult.Success, actual: resultado);

        }

        [TestMethod]
        [DataRow("Felipe")]
        public void IsValid_DebeRetornarExitoso_SiLaPrimeraLetraEsMayuscula(string valor)
        {

            //Preparar
            var primeraLetraMayusculaAttribute = new PrimeraLetraMayusculaAttribute();
            var validationConext = new ValidationContext(new object());

            //Probar
            var resultado = primeraLetraMayusculaAttribute.GetValidationResult(valor, validationConext);

            //Verificar
            Assert.AreEqual(expected: ValidationResult.Success, actual: resultado);

        }

        [TestMethod]
        [DataRow("armando")]
        public void IsValid_DebeRetorError_SiLaPrimeraLetraNoEsMayuscula(string valor)
        {

            //Preparar
            var primeraLetraMayusculaAttribute = new PrimeraLetraMayusculaAttribute();
            var validationConext = new ValidationContext(new object());

            //Probar
            var resultado = primeraLetraMayusculaAttribute.GetValidationResult(valor, validationConext);

            //Verificar
            Assert.AreEqual(expected: new   ValidationResult("La primera letra debe ser mayuscula").ErrorMessage, actual: resultado?.ErrorMessage);

        }

    }
}
