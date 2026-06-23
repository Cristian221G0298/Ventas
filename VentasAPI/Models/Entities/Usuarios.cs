using System;
using System.Collections.Generic;

namespace SalesAPI.Models.Entities;

public partial class Usuarios
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public string Correo { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public virtual ICollection<Refreshtokenusuario> Refreshtokenusuario { get; set; } = new List<Refreshtokenusuario>();
}
