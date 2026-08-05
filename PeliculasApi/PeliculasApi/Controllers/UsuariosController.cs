using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.IdentityModel.Tokens;
using PeliculasApi.DTOs;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace PeliculasApi.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "admin")]
    public class UsuariosController : CustomBaseController
    {

        public RoleManager<IdentityRole> _roleManager { get; }
        public UserManager<IdentityUser> _userManager { get; }
        public SignInManager<IdentityUser> _signInManager { get; }
        public IConfiguration _configuration { get; }

        private new const string cacheTag = "usuarios";

        public UsuariosController(UserManager<IdentityUser> userManager, SignInManager<IdentityUser> signInManager, RoleManager<IdentityRole> roleManager,
                                 IConfiguration configuration, ApplicationDbContext context, IMapper mapper, IOutputCacheStore outputCacheStore) :
                                 base(context, mapper, outputCacheStore, cacheTag)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
            _roleManager = roleManager;

        }

        [HttpGet("ListadoUsuarios")]
        public async Task<List<UsuarioDTO>> ListadoUsuarios([FromQuery] PaginacionDTO paginacionDTO)
        {
            return await Get<IdentityUser, UsuarioDTO, string>(paginacionDTO, ordenarPor: e => e.Email!);
        }


        [HttpPost("registrar")]
        [AllowAnonymous]
        public async Task<ActionResult<RespuestaAutenticacionDTO>> Registrar(CredencialesUsuarioDTO credencialesUsuarioDTO)
        {

            var usuario = new IdentityUser()
            {
                Email = credencialesUsuarioDTO.Email,
                UserName = credencialesUsuarioDTO.Email,
                
            };

            var resultado = await _userManager.CreateAsync(usuario, credencialesUsuarioDTO.Password);

            if (resultado.Succeeded)
            {
                if (_userManager.Users.Count() == 1)
                {
                   await HacerAdmin(new EditarClaimDTO { Email = usuario.Email });
                }

                return await ConstruirToken(usuario);

            }
            else
            {
                return BadRequest(resultado.Errors);
            }

        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<ActionResult<RespuestaAutenticacionDTO>> Login(CredencialesUsuarioDTO credencialesUsuarioDTO)
        {
            var usuario = await _userManager.FindByEmailAsync(credencialesUsuarioDTO.Email);

            if (usuario is null)
            {
                var errores = ConstruirLoginIncorrecto();
                return BadRequest(errores);
            }

            var resultado = await _signInManager.CheckPasswordSignInAsync(usuario, credencialesUsuarioDTO.Password, lockoutOnFailure: false);

            if (resultado.Succeeded)
            {
                return await ConstruirToken(usuario);
            }
            else
            {

                var errores = ConstruirLoginIncorrecto();
                return BadRequest(errores);
            }
        }

        private List<IdentityError> ConstruirLoginIncorrecto()
        {
            var identityError = new IdentityError()
            {
                Description = "Login Incorrecto",
                
            };

            var errores = new List<IdentityError>();

            errores.Add(identityError);

            return errores;
        }


        [HttpPost("HacerAdmin")]
        public async Task<IActionResult> HacerAdmin([FromBody] EditarClaimDTO editarClaimDTO)
        {

            var usuario = await _userManager.FindByEmailAsync(editarClaimDTO.Email);

            if (usuario is null)
                return NotFound();

            //Primero se agrega el rol
            if (!await _roleManager.RoleExistsAsync("admin"))
            {
                await _roleManager.CreateAsync(new IdentityRole("admin"));
            }

            var roles = await _userManager.GetRolesAsync(usuario);

            if (!roles.Contains("admin"))
            {
               var result = await _userManager.AddToRoleAsync(usuario, "admin");
            }

            return NoContent();

        }

        [HttpPost("RemoverAdmin")]
        public async Task<IActionResult> RemoverAdmin([FromBody] EditarClaimDTO editarClaimDTO)
        {

            var usuario = await _userManager.FindByEmailAsync(editarClaimDTO.Email);


            if (usuario is null)
                return NotFound();

            var roles = await _userManager.GetRolesAsync(usuario);

            if (roles.Contains("admin"))
            {
                await _userManager.RemoveFromRoleAsync(usuario, "admin");
            }

            return NoContent();

        }

        private async Task<RespuestaAutenticacionDTO> ConstruirToken(IdentityUser identityusse)
        {
            var claims = new List<Claim>()
           {
               new Claim("email", identityusse.Email!),
               new Claim(ClaimTypes.NameIdentifier, identityusse.Id)
           };

            var claimsDB = await _userManager.GetClaimsAsync(identityusse);
            claims.AddRange(claimsDB);

            var roles = await _userManager.GetRolesAsync(identityusse);
            var claimsRoles = roles.Select(rol => new Claim(ClaimTypes.Role, rol)).ToList();
            claims.AddRange(claimsRoles);

            var llave = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["llavejwt"]!));

            var creds = new SigningCredentials(llave, SecurityAlgorithms.HmacSha256);
            var expiration = DateTime.UtcNow.AddDays(1);

            var tokenSeguridad = new JwtSecurityToken
                (
                issuer: null,
                audience: null,
                claims: claims,
                expires: expiration,
                signingCredentials: creds
                );

            var token = new JwtSecurityTokenHandler().WriteToken(tokenSeguridad);
            return new RespuestaAutenticacionDTO() { Token = token, Expiracion = expiration };

        }

    }

}