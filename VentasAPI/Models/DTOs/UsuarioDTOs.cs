namespace SalesAPI.Models.DTOs
{
    public class UsuarioDTO
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
    }

    public class RegistrarUsuarioDTO
    {
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Password { get; set; } = null!;
    }

    public class EditarUsuarioDTO : RegistrarUsuarioDTO
    {
        public int Id { get; set; }
    }
}
