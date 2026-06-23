using Microsoft.AspNetCore.Mvc;
using SalesAPI.Models.DTOs;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController(AuthService service) : ControllerBase
    {
        AuthService service = service;

        [HttpPost("login")]
        public IActionResult Login(LoginUsuarioDTO dto)
        {
            try
            {
                var token = service.Login(dto);
                return Ok(token);
            }
            catch (KeyNotFoundException)
            {
                return BadRequest("Correo o contraseña incorrectos");
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpPost("renovar")]
        public IActionResult Renovar(UsuarioTokenRenovationDTO dto)
        {
            try
            {
                var token = service.RenovarToken(dto);
                return Ok(token);
            }
            catch (UnauthorizedAccessException)
            {
                return Unauthorized();
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }
    }
}
