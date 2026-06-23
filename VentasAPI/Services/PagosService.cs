using AutoMapper;
using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Services
{
    public class PagosService(Repository<Pagos> repos, IMapper mapper, IValidator<AgregarPagoDTO> agregarValidator,
        IValidator<EditarPagoDTO> editarValidator)
    {
        Repository<Pagos> repos = repos;
        IMapper mapper = mapper;
        IValidator<AgregarPagoDTO> agregarValidator = agregarValidator;
        IValidator<EditarPagoDTO> editarValidator = editarValidator;

        public List<PagoDTO> GetAll()
        {
            var pagos = repos.GetAll().ToList();
            return mapper.Map<List<PagoDTO>>(pagos);
        }

        public List<PagoDTO> GetByVenta(int idVenta)
        {
            var pagos = repos.GetAll().Where(x => x.IdVenta == idVenta).ToList();
            return mapper.Map<List<PagoDTO>>(pagos);
        }

        public PagoDTO? GetById(int id)
        {
            var pago = repos.GetById(id);
            return pago is null ? null : mapper.Map<PagoDTO>(pago);
        }

        public (bool resul, List<string> errores) Agregar(AgregarPagoDTO dto)
        {
            var validation = agregarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var pago = mapper.Map<Pagos>(dto);
                pago.FechaPago = DateTime.Now;
                repos.Add(pago);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al guardar el pago"]);
            }
        }

        public (bool resul, List<string> errores) Editar(EditarPagoDTO dto)
        {
            var validation = editarValidator.Validate(dto);
            if (!validation.IsValid) return (false, validation.Errors.Select(e => e.ErrorMessage).ToList());
            try
            {
                var pago = repos.GetById(dto.Id);
                if (pago is null) return (false, ["El pago no existe"]);

                mapper.Map(dto, pago);
                repos.Update(pago);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al editar el pago"]);
            }
        }

        public (bool resul, List<string> errores) Eliminar(int id)
        {
            try
            {
                var pago = repos.GetById(id);
                if (pago is null) return (false, ["El pago no existe"]);

                repos.Delete(pago);
                repos.SaveChanges();
                return (true, []);
            }
            catch
            {
                return (false, ["Ha ocurrido un error al eliminar el pago"]);
            }
        }
    }
}
