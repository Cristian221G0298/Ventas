using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Models.Validators
{
    public class AgregarClienteValidator : AbstractValidator<AgregarClienteDTO>
    {
        public AgregarClienteValidator()
        {
            RuleFor(x => x.Nombre).NotEmpty().WithMessage("Escriba el nombre del cliente").MaximumLength(100)
                .WithMessage("El nombre no debe exceder 100 caracteres");
            RuleFor(x => x.Telefono).NotEmpty().WithMessage("Escriba el teléfono del cliente").MaximumLength(20)
                .WithMessage("El teléfono no debe exceder 20 caracteres");
            RuleFor(x => x.Correo).NotEmpty().WithMessage("Escriba el correo del cliente").MaximumLength(100)
                .WithMessage("El correo no debe exceder 100 caracteres").EmailAddress().WithMessage("El correo no es válido");
            RuleFor(x => x.Direccion).NotEmpty().WithMessage("Escriba la dirección del cliente").MaximumLength(200)
                .WithMessage("La dirección no debe exceder 200 caracteres");
        }
    }

    public class EditarClienteValidator : AbstractValidator<EditarClienteDTO>
    {
        public EditarClienteValidator()
        {
            RuleFor(x => x.Nombre).NotEmpty().WithMessage("Escriba el nombre del cliente").MaximumLength(100)
                .WithMessage("El nombre no debe exceder 100 caracteres");
            RuleFor(x => x.Telefono).NotEmpty().WithMessage("Escriba el teléfono del cliente").MaximumLength(20)
                .WithMessage("El teléfono no debe exceder 20 caracteres");
            RuleFor(x => x.Correo).NotEmpty().WithMessage("Escriba el correo del cliente").MaximumLength(100)
                .WithMessage("El correo no debe exceder 100 caracteres").EmailAddress().WithMessage("El correo no es válido");
            RuleFor(x => x.Direccion).NotEmpty().WithMessage("Escriba la dirección del cliente").MaximumLength(200)
                .WithMessage("La dirección no debe exceder 200 caracteres");
        }
    }
}
