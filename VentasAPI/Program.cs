using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SalesAPI.Mappings;
using SalesAPI.Models.DTOs;
using SalesAPI.Models.Entities;
using SalesAPI.Models.Validators;
using SalesAPI.Repositories;
using SalesAPI.Services;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(x =>
{
    x.TokenValidationParameters.IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration.GetValue<string>("Jwt:SecretKey") ?? ""));

    x.TokenValidationParameters.ValidateAudience = true;
    x.TokenValidationParameters.ValidateIssuer = true;
    x.TokenValidationParameters.ValidateLifetime = true;
    x.TokenValidationParameters.ValidAudience = builder.Configuration.GetValue<string>("Jwt:Audience");
    x.TokenValidationParameters.ValidIssuer = builder.Configuration.GetValue<string>("Jwt:Issuer");
});

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddDbContext<SalesDashboardContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        ServerVersion.AutoDetect(builder.Configuration.GetConnectionString("DefaultConnection"))
    ));

builder.Services.AddScoped(typeof(Repository<>), typeof(Repository<>));

builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<UsuariosService>();
builder.Services.AddScoped<ClientesService>();
builder.Services.AddScoped<VentasService>();
builder.Services.AddScoped<PagosService>();
builder.Services.AddScoped<DashboardService>();

builder.Services.AddAutoMapper(typeof(MappingProfile));

builder.Services.AddScoped<IValidator<LoginUsuarioDTO>, LoginUsuarioValidator>();
builder.Services.AddScoped<IValidator<RegistrarUsuarioDTO>, RegistrarUsuarioValidator>();
builder.Services.AddScoped<IValidator<EditarUsuarioDTO>, EditarUsuarioValidator>();
builder.Services.AddScoped<IValidator<AgregarClienteDTO>, AgregarClienteValidator>();
builder.Services.AddScoped<IValidator<EditarClienteDTO>, EditarClienteValidator>();
builder.Services.AddScoped<IValidator<AgregarVentaDTO>, AgregarVentaValidator>();
builder.Services.AddScoped<IValidator<EditarVentaDTO>, EditarVentaValidator>();
builder.Services.AddScoped<IValidator<AgregarPagoDTO>, AgregarPagoValidator>();
builder.Services.AddScoped<IValidator<EditarPagoDTO>, EditarPagoValidator>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

var app = builder.Build();

app.UseCors();

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SalesDashboardContext>();
    db.Database.EnsureCreated();
}

app.Run();
