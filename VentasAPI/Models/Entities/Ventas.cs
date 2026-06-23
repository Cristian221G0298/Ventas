using System;
using System.Collections.Generic;

namespace SalesAPI.Models.Entities;

public partial class Ventas
{
    public int Id { get; set; }

    public int IdCliente { get; set; }

    public decimal Total { get; set; }

    public DateTime FechaVenta { get; set; }

    public virtual Clientes IdClienteNavigation { get; set; } = null!;

    public virtual ICollection<Pagos> Pagos { get; set; } = new List<Pagos>();
}
