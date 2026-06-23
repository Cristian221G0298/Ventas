using System;
using System.Collections.Generic;

namespace SalesAPI.Models.Entities;

public partial class Pagos
{
    public int Id { get; set; }

    public int IdVenta { get; set; }

    public decimal Monto { get; set; }

    public string Metodo { get; set; } = null!;

    public DateTime FechaPago { get; set; }

    public virtual Ventas IdVentaNavigation { get; set; } = null!;
}
