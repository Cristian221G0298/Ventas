using AutoMapper;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Services
{
    public class VentasService(Repository<Ventas> repos, Repository<Clientes> reposCliente, IMapper mapper,
        IValidator<AgregarVentaDTO> agregarValidator, IValidator<EditarVentaDTO> editarValidator)
    {
        Repository<Ventas> repos = repos;
        Repository<Clientes> reposCliente = reposCliente;
        IMapper mapper = mapper;
        IValidator<AgregarVentaDTO> agregarValidator = agregarValidator;
        IValidator<EditarVentaDTO> editarValidator = editarValidator;

        public List<VentaDTO> GetAll()
        {
            var ventas = repos.GetAll().Include(v => v.IdClienteNavigation).ToList();
            return mapper.Map<List<VentaDTO>>(ventas);
        }

        public VentaDTO? GetById(int id)
        {
            var venta = repos.GetAll().Include(v => v.IdClienteNavigation).FirstOrDefault(v => v.Id == id);
            return venta is null ? null : mapper.Map<VentaDTO>(venta);
        }

        public (bool resul, List<string> errores) Agregar(AgregarVentaDTO dto)
        {
            var validation = agregarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var venta = mapper.Map<Ventas>(dto);
                venta.FechaVenta = DateTime.Now;
                repos.Add(venta);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al guardar la venta"]);
            }
        }

        public (bool resul, List<string> errores) Editar(EditarVentaDTO dto)
        {
            var validation = editarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var venta = repos.GetById(dto.Id);
                if (venta is null) return (false, ["La venta no existe"]);

                mapper.Map(dto, venta);
                repos.Update(venta);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al editar la venta"]);
            }
        }

        public (bool resul, List<string> errores) Eliminar(int id)
        {
            try
            {
                var venta = repos.GetById(id);
                if (venta is null) return (false, ["La venta no existe"]);

                repos.Delete(venta);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al eliminar la venta"]);
            }
        }
    }
}
