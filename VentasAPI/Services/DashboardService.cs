using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Services
{
    public class DashboardService(Repository<Ventas> reposVenta, Repository<Clientes> reposCliente)
    {
        Repository<Ventas> reposVenta = reposVenta;
        Repository<Clientes> reposCliente = reposCliente;

        public DashboardDTO GetEstadisticas()
        {
            var ahora = DateTime.Now;
            var hoy = ahora.Date;
            var inicioMes = new DateTime(ahora.Year, ahora.Month, 1);

            var ventasHoy = reposVenta.GetAll().Count(x => x.FechaVenta >= hoy);
            var ventasMes = reposVenta.GetAll().Count(x => x.FechaVenta >= inicioMes);
            var totalClientes = reposCliente.GetAll().Count();
            var ingresosTotales = reposVenta.GetAll().Sum(x => (decimal?)x.Total) ?? 0;

            return new DashboardDTO
            {
                VentasHoy = ventasHoy,
                VentasMes = ventasMes,
                TotalClientes = totalClientes,
                IngresosTotales = ingresosTotales
            };
        }
    }
}
