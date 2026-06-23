namespace SalesAPI.Models.DTOs
{
    public class ClienteDTO
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = null!;
        public string Telefono { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Direccion { get; set; } = null!;
        public double? Latitud { get; set; }
        public double? Longitud { get; set; }
    }

    public class AgregarClienteDTO
    {
        public string Nombre { get; set; } = null!;
        public string Telefono { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Direccion { get; set; } = null!;
        public double? Latitud { get; set; }
        public double? Longitud { get; set; }
    }

    public class EditarClienteDTO : AgregarClienteDTO
    {
        public int Id { get; set; }
    }
}
