namespace SalesAPI.Models.DTOs
{
    public class LoginUsuarioDTO
    {
        public string? Correo { get; set; }
        public string? Password { get; set; }
    }

    public class UsuarioTokenRenovationDTO
    {
        public string RefreshToken { get; set; } = null!;
    }

    public class UsuarioTokenDTO
    {
        public string? Token { get; set; }
        public string? RefreshToken { get; set; }
    }
}
