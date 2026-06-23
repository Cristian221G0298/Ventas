using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SalesAPI.Services;

namespace SalesAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class DashboardController(DashboardService service) : ControllerBase
    {
        DashboardService service = service;

        [HttpGet]
        public IActionResult GetEstadisticas()
        {
            try
            {
                var estadisticas = service.GetEstadisticas();
                return Ok(estadisticas);
            }
            catch
            {
                return BadRequest("Ha ocurrido un error");
            }
        }
    }
}
