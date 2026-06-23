using Microsoft.IdentityModel.Tokens;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace SalesAPI.Services
{
    public class AuthService(Repository<Usuarios> reposUsuario, Repository<Refreshtokenusuario> reposRT, IConfiguration configuration)
    {
        Repository<Usuarios> reposUsuario = reposUsuario;
        Repository<Refreshtokenusuario> reposRT = reposRT;
        IConfiguration configuration = configuration;

        public UsuarioTokenDTO Login(LoginUsuarioDTO dto)
        {
            var hash = Sha256Helper.ComputeHash(dto.Password ?? "");

            var usuario = reposUsuario.GetAll().FirstOrDefault(x => x.Correo == dto.Correo && x.PasswordHash == hash);

            if (usuario is null)
                throw new KeyNotFoundException();

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, usuario.Id.ToString()),
                new Claim(ClaimTypes.Email, usuario.Correo),
                new Claim("Nombre", usuario.Nombre),
                new Claim(ClaimTypes.Role, "Usuario")
            };

            var token = GenerarJWT(claims);
            var refreshToken = Guid.NewGuid().ToString();

            var nuevoRT = new Refreshtokenusuario
            {
                Token = refreshToken,
                FechaVigencia = DateTime.UtcNow.AddDays(1),
                IdUsuario = usuario.Id
            };

            reposRT.Add(nuevoRT);
            reposRT.SaveChanges();

            return new UsuarioTokenDTO
            {
                Token = token,
                RefreshToken = refreshToken
            };
        }

        public UsuarioTokenDTO RenovarToken(UsuarioTokenRenovationDTO dto)
        {
            var rt = reposRT.GetAll().FirstOrDefault(x => x.Token == dto.RefreshToken);

            if (rt is null || rt.FechaVigencia < DateTime.UtcNow)
                throw new UnauthorizedAccessException();

            var usuario = reposUsuario.GetById(rt.IdUsuario);
            if (usuario is null)
                throw new KeyNotFoundException();

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, usuario.Id.ToString()),
                new Claim(ClaimTypes.Email, usuario.Correo),
                new Claim("Nombre", usuario.Nombre),
                new Claim(ClaimTypes.Role, "Usuario")
            };

            var token = GenerarJWT(claims);
            var refreshToken = Guid.NewGuid().ToString();

            var nuevoRT = new Refreshtokenusuario
            {
                Token = refreshToken,
                FechaVigencia = DateTime.UtcNow.AddDays(1),
                IdUsuario = usuario.Id
            };

            reposRT.Add(nuevoRT);
            reposRT.Delete(rt);
            reposRT.SaveChanges();

            return new UsuarioTokenDTO
            {
                Token = token,
                RefreshToken = refreshToken
            };
        }

        string GenerarJWT(List<Claim> claims)
        {
            var key = configuration.GetValue<string>("Jwt:SecretKey");

            var tokenDescriptor = new JwtSecurityToken(
                issuer: configuration.GetValue<string>("Jwt:Issuer"),
                audience: configuration.GetValue<string>("Jwt:Audience"),
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(5),
                signingCredentials: new SigningCredentials(
                    new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key ?? "")),
                    SecurityAlgorithms.HmacSha256)
            );

            return new JwtSecurityTokenHandler().WriteToken(tokenDescriptor);
        }
    }
}
