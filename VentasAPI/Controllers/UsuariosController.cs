using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SalesAPI.Models.DTOs;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class UsuariosController(UsuariosService service) : ControllerBase
    {
        UsuariosService service = service;

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var usuarios = service.GetAll();
                return Ok(usuarios);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            try
            {
                var usuario = service.GetById(id);
                if (usuario is null) return NotFound();
                return Ok(usuario);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [AllowAnonymous]
        [HttpPost]
        public IActionResult Post(RegistrarUsuarioDTO dto)
        {
            var (resul, errores) = service.Registrar(dto);
            if (!resul) return BadRequest(errores);
            return Ok();
        }

        [HttpPut]
        public IActionResult Put(EditarUsuarioDTO dto)
        {
            var (resul, errores) = service.Editar(dto);
            if (!resul) return BadRequest(errores);
            return Ok();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var (resul, errores) = service.Eliminar(id);
            if (!resul) return BadRequest(errores);
            return Ok();
        }
    }
}
