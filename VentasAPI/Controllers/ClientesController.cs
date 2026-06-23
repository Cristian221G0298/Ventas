using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SalesAPI.Models.DTOs;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class ClientesController(ClientesService service) : ControllerBase
    {
        ClientesService service = service;

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var clientes = service.GetAll();
                return Ok(clientes);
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
                var cliente = service.GetById(id);
                if (cliente is null) return NotFound();
                return Ok(cliente);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpPost]
        public IActionResult Post(AgregarClienteDTO dto)
        {
            var (resul, errores) = service.Agregar(dto);
            if (!resul) return BadRequest(errores);
            return Ok();
        }

        [HttpPut]
        public IActionResult Put(EditarClienteDTO dto)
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
