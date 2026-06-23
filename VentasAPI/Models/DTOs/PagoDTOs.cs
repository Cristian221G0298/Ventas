namespace SalesAPI.Models.DTOs
{
    public class PagoDTO
    {
        public int Id { get; set; }
        public int IdVenta { get; set; }
        public decimal Monto { get; set; }
        public string Metodo { get; set; } = null!;
        public DateTime FechaPago { get; set; }
    }

    public class AgregarPagoDTO
    {
        public int IdVenta { get; set; }
        public decimal Monto { get; set; }
        public string Metodo { get; set; } = null!;
    }

    public class EditarPagoDTO : AgregarPagoDTO
    {
        public int Id { get; set; }
    }

    public class DashboardDTO
    {
        public int VentasHoy { get; set; }
        public int VentasMes { get; set; }
        public int TotalClientes { get; set; }
        public decimal IngresosTotales { get; set; }
    }
}
