namespace SalesAPI.Models.DTOs
{
    public class VentaDTO
    {
        public int Id { get; set; }
        public int IdCliente { get; set; }
        public string NombreCliente { get; set; } = null!;
        public decimal Total { get; set; }
        public DateTime FechaVenta { get; set; }
    }

    public class AgregarVentaDTO
    {
        public int IdCliente { get; set; }
        public decimal Total { get; set; }
    }

    public class EditarVentaDTO : AgregarVentaDTO
    {
        public int Id { get; set; }
    }
}
