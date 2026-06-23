using AutoMapper;
using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Services
{
    public class ClientesService(Repository<Clientes> repos, IMapper mapper, IValidator<AgregarClienteDTO> agregarValidator,
        IValidator<EditarClienteDTO> editarValidator)
    {
        Repository<Clientes> repos = repos;
        IMapper mapper = mapper;
        IValidator<AgregarClienteDTO> agregarValidator = agregarValidator;
        IValidator<EditarClienteDTO> editarValidator = editarValidator;

        public List<ClienteDTO> GetAll()
        {
            var clientes = repos.GetAll().ToList();
            return mapper.Map<List<ClienteDTO>>(clientes);
        }

        public EditarClienteDTO? GetById(int id)
        {
            var cliente = repos.GetById(id);
            return cliente is null ? null : mapper.Map<EditarClienteDTO>(cliente);
        }

        public (bool resul, List<string> errores) Agregar(AgregarClienteDTO dto)
        {
            var validation = agregarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var cliente = mapper.Map<Clientes>(dto);
                repos.Add(cliente);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al guardar el cliente"]);
            }
        }

        public (bool resul, List<string> errores) Editar(EditarClienteDTO dto)
        {
            var validation = editarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var cliente = repos.GetById(dto.Id);
                if (cliente is null) return (false, ["El cliente no existe"]);

                mapper.Map(dto, cliente);
                repos.Update(cliente);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al editar el cliente"]);
            }
        }

        public (bool resul, List<string> errores) Eliminar(int id)
        {
            try
            {
                var cliente = repos.GetById(id);
                if (cliente is null) return (false, ["El cliente no existe"]);

                repos.Delete(cliente);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al eliminar el cliente"]);
            }
        }
    }
}
