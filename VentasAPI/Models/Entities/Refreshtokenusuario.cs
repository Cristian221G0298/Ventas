using System;
using System.Collections.Generic;

namespace SalesAPI.Models.Entities;

public partial class Refreshtokenusuario
{
    public int Id { get; set; }

    public string Token { get; set; } = null!;

    public DateTime FechaVigencia { get; set; }

    public int IdUsuario { get; set; }

    public virtual Usuarios IdUsuarioNavigation { get; set; } = null!;
}
