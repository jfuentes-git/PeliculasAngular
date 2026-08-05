using Microsoft.AspNetCore.Mvc.ModelBinding;
using System.Text.Json;

namespace PeliculasApi.Utilidades
{
    public class TypeBinder : IModelBinder
    {
        public Task BindModelAsync(ModelBindingContext bindingContext)
        {
           
            //Se obtiene el nombre de la propiedad que es GenerosIds
            var nombrePropiedad = bindingContext.ModelName;

            //Obtiene el valor de la propiedad que es GenerosIds, si no se encuentra se devuelve ValueProviderResult.None
            var valor = bindingContext.ValueProvider.GetValue(nombrePropiedad);

            if(valor == ValueProviderResult.None)
            {
                 return Task.CompletedTask;
            }

            try
            {
                var tipoDestino = bindingContext.ModelMetadata.ModelType;

                var valorDeserealiazado = System.Text.Json.JsonSerializer.Deserialize(valor.FirstValue!, tipoDestino , new JsonSerializerOptions() {PropertyNameCaseInsensitive = true });
                bindingContext.Result = ModelBindingResult.Success(valorDeserealiazado);
            }
            catch (Exception)
            {
                bindingContext.ModelState.TryAddModelError(nombrePropiedad, "El valor dado no es del tipo adecuado.");
            }

            return Task.CompletedTask;
        }
    }
}
