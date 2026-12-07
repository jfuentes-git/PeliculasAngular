using System.ComponentModel.DataAnnotations;

namespace PeliculasApi.Validaciones
{
    public class PrimeraLetraMayusculaAttribute : ValidationAttribute
    {
        protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
        {

            if (string.IsNullOrEmpty(value?.ToString())) {

                return ValidationResult.Success;
            }

            var PrimeraLetra = value.ToString()![0].ToString();

            if (PrimeraLetra != PrimeraLetra.ToUpper())
            {
                return new ValidationResult("La primera letra debe ser mayuscula");
            }

            return ValidationResult.Success;
        }



    }
}
