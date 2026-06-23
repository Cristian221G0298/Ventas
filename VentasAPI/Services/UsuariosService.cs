using AutoMapper;
using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Services
{
    public class UsuariosService(Repository<Usuarios> repos, IMapper mapper, IValidator<RegistrarUsuarioDTO> registrarValidator,
        IValidator<EditarUsuarioDTO> editarValidator)
    {
        Repository<Usuarios> repos = repos;
        IMapper mapper = mapper;
        IValidator<RegistrarUsuarioDTO> registrarValidator = registrarValidator;
        IValidator<EditarUsuarioDTO> editarValidator = editarValidator;

        public List<UsuarioDTO> GetAll()
        {
            var usuarios = repos.GetAll().ToList();
            return mapper.Map<List<UsuarioDTO>>(usuarios);
        }

        public EditarUsuarioDTO? GetById(int id)
        {
            var usuario = repos.GetById(id);
            return usuario is null ? null : mapper.Map<EditarUsuarioDTO>(usuario);
        }

        public (bool resul, List<string> errores) Registrar(RegistrarUsuarioDTO dto)
        {
            var validation = registrarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                dto.Password = Sha256Helper.ComputeHash(dto.Password);
                var usuario = mapper.Map<Usuarios>(dto);
                usuario.PasswordHash = dto.Password;
                repos.Add(usuario);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al registrar el usuario"]);
            }
        }

        public (bool resul, List<string> errores) Editar(EditarUsuarioDTO dto)
        {
            var validation = editarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var usuario = repos.GetById(dto.Id);
                if (usuario is null) return (false, ["El usuario no existe"]);

                dto.Password = Sha256Helper.ComputeHash(dto.Password);
                mapper.Map(dto, usuario);
                usuario.PasswordHash = dto.Password;
                repos.Update(usuario);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al editar el usuario"]);
            }
        }

        public (bool resul, List<string> errores) Eliminar(int id)
        {
            try
            {
                var usuario = repos.GetById(id);
                if (usuario is null) return (false, ["El usuario no existe"]);

                repos.Delete(usuario);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al eliminar el usuario"]);
            }
        }
    }
}
