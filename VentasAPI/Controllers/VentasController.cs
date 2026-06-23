using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SalesAPI.Models.DTOs;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class VentasController(VentasService service) : ControllerBase
    {
        VentasService service = service;

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var ventas = service.GetAll();
                return Ok(ventas);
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
                var venta = service.GetById(id);
                if (venta is null) return NotFound();
                return Ok(venta);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpPost]
        public IActionResult Post(AgregarVentaDTO dto)
        {
            var (resul, errores) = service.Agregar(dto);
            if (!resul) return BadRequest(errores);
            return Ok();
        }

        [HttpPut]
        public IActionResult Put(EditarVentaDTO dto)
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
