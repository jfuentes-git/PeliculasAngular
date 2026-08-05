using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PeliculasApi.Entidades;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace PeliculasApi.Entidades
{
    public interface IId 
    {
        public int Id { get; set;}

    }
}

