using AutoMapper;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;

namespace SalesAPI.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Usuarios, UsuarioDTO>();
            CreateMap<Usuarios, RegistrarUsuarioDTO>();
            CreateMap<Usuarios, EditarUsuarioDTO>();
            CreateMap<RegistrarUsuarioDTO, Usuarios>();
            CreateMap<EditarUsuarioDTO, Usuarios>();

            CreateMap<Clientes, ClienteDTO>();
            CreateMap<Clientes, AgregarClienteDTO>();
            CreateMap<Clientes, EditarClienteDTO>();
            CreateMap<AgregarClienteDTO, Clientes>();
            CreateMap<EditarClienteDTO, Clientes>();

            CreateMap<Ventas, VentaDTO>()
                .ForMember(dest => dest.NombreCliente, opt => opt.MapFrom(src => src.IdClienteNavigation.Nombre));
            CreateMap<AgregarVentaDTO, Ventas>();
            CreateMap<EditarVentaDTO, Ventas>();

            CreateMap<Pagos, PagoDTO>();
            CreateMap<AgregarPagoDTO, Pagos>();
            CreateMap<EditarPagoDTO, Pagos>();
        }
    }
}
