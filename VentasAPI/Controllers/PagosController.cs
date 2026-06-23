using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SalesAPI.Models.DTOs;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class PagosController(PagosService service) : ControllerBase
    {
        PagosService service = service;

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var pagos = service.GetAll();
                return Ok(pagos);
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
                var pago = service.GetById(id);
                if (pago is null) return NotFound();
                return Ok(pago);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpGet("venta/{idVenta}")]
        public IActionResult GetByVenta(int idVenta)
        {
            try
            {
                var pagos = service.GetByVenta(idVenta);
                return Ok(pagos);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }

        [HttpPost]
        public IActionResult Post(AgregarPagoDTO dto)
        {
            var (resul, errores) = service.Agregar(dto);
            if (!resul) return BadRequest(errores);
            return Ok();
        }

        [HttpPut]
        public IActionResult Put(EditarPagoDTO dto)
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
