using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Models.Validators
{
    public class AgregarVentaValidator : AbstractValidator<AgregarVentaDTO>
    {
        Repository<Clientes> reposCliente;

        public AgregarVentaValidator(Repository<Clientes> reposCliente)
        {
            this.reposCliente = reposCliente;

            RuleFor(x => x.IdCliente).Must(ExisteCliente).WithMessage("El cliente no existe");
            RuleFor(x => x.Total).GreaterThan(0).WithMessage("El total debe ser mayor a 0");
        }

        bool ExisteCliente(int id)
        {
            return reposCliente.GetAll().Any(x => x.Id == id);
        }
    }

    public class EditarVentaValidator : AbstractValidator<EditarVentaDTO>
    {
        Repository<Clientes> reposCliente;

        public EditarVentaValidator(Repository<Clientes> reposCliente)
        {
            this.reposCliente = reposCliente;

            RuleFor(x => x.IdCliente).Must(ExisteCliente).WithMessage("El cliente no existe");
            RuleFor(x => x.Total).GreaterThan(0).WithMessage("El total debe ser mayor a 0");
        }

        bool ExisteCliente(int id)
        {
            return reposCliente.GetAll().Any(x => x.Id == id);
        }
    }

    public class AgregarPagoValidator : AbstractValidator<AgregarPagoDTO>
    {
        Repository<Ventas> reposVenta;

        public AgregarPagoValidator(Repository<Ventas> reposVenta)
        {
            this.reposVenta = reposVenta;

            RuleFor(x => x.IdVenta).Must(ExisteVenta).WithMessage("La venta no existe");
            RuleFor(x => x.Monto).GreaterThan(0).WithMessage("El monto debe ser mayor a 0");
            RuleFor(x => x.Metodo).NotEmpty().WithMessage("Indique el método de pago").MaximumLength(50)
                .WithMessage("El método no debe exceder 50 caracteres");
        }

        bool ExisteVenta(int id)
        {
            return reposVenta.GetAll().Any(x => x.Id == id);
        }
    }

    public class EditarPagoValidator : AbstractValidator<EditarPagoDTO>
    {
        Repository<Ventas> reposVenta;

        public EditarPagoValidator(Repository<Ventas> reposVenta)
        {
            this.reposVenta = reposVenta;

            RuleFor(x => x.IdVenta).Must(ExisteVenta).WithMessage("La venta no existe");
            RuleFor(x => x.Monto).GreaterThan(0).WithMessage("El monto debe ser mayor a 0");
            RuleFor(x => x.Metodo).NotEmpty().WithMessage("Indique el método de pago").MaximumLength(50)
                .WithMessage("El método no debe exceder 50 caracteres");
        }

        bool ExisteVenta(int id)
        {
            return reposVenta.GetAll().Any(x => x.Id == id);
        }
    }
}
