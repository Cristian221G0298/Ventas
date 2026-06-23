using FluentValidation;
using SalesAPI.Models.DTOs;

namespace SalesAPI.Models.Validators
{
    public class LoginUsuarioValidator : AbstractValidator<LoginUsuarioDTO>
    {
        public LoginUsuarioValidator()
        {
            RuleFor(x => x.Correo).NotEmpty().WithMessage("Escriba su correo electrónico");
            RuleFor(x => x.Password).NotEmpty().WithMessage("Escriba su contraseña");
        }
    }
}
