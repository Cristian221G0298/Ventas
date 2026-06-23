using FluentValidation;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Repositories;

namespace SalesAPI.Models.Validators
{
    public class RegistrarUsuarioValidator : AbstractValidator<RegistrarUsuarioDTO>
    {
        Repository<Usuarios> repos;

        public RegistrarUsuarioValidator(Repository<Usuarios> repos)
        {
            this.repos = repos;

            RuleFor(x => x.Nombre).NotEmpty().WithMessage("Escriba su nombre").MaximumLength(100)
                .WithMessage("El nombre no debe exceder 100 caracteres");
            RuleFor(x => x.Correo).NotEmpty().WithMessage("Escriba su correo electrónico").MaximumLength(100)
                .WithMessage("El correo no debe exceder 100 caracteres").EmailAddress().WithMessage("El correo no es válido")
                .Must(CorreoDisponible).WithMessage("Este correo ya está registrado");
            RuleFor(x => x.Password).NotEmpty().WithMessage("Escriba su contraseña").MinimumLength(8)
                .WithMessage("La contraseña debe tener al menos 8 caracteres");
        }

        bool CorreoDisponible(string correo)
        {
            return !repos.GetAll().Any(x => x.Correo == correo);
        }
    }

    public class EditarUsuarioValidator : AbstractValidator<EditarUsuarioDTO>
    {
        Repository<Usuarios> repos;

        public EditarUsuarioValidator(Repository<Usuarios> repos)
        {
            this.repos = repos;

            RuleFor(x => x.Nombre).NotEmpty().WithMessage("Escriba su nombre").MaximumLength(100)
                .WithMessage("El nombre no debe exceder 100 caracteres");
            RuleFor(x => x.Correo).NotEmpty().WithMessage("Escriba su correo electrónico").MaximumLength(100)
                .WithMessage("El correo no debe exceder 100 caracteres").EmailAddress().WithMessage("El correo no es válido");
            RuleFor(x => x).Must(CorreoDisponible).WithMessage("Este correo ya está registrado");
            RuleFor(x => x.Password).NotEmpty().WithMessage("Escriba su contraseña").MinimumLength(8)
                .WithMessage("La contraseña debe tener al menos 8 caracteres");
        }

        bool CorreoDisponible(EditarUsuarioDTO dto)
        {
            return !repos.GetAll().Any(x => x.Id != dto.Id && x.Correo == dto.Correo);
        }
    }
}
