using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace SalesAPI.Models.Entities;

public partial class SalesDashboardContext : DbContext
{
    public SalesDashboardContext()
    {
    }

    public SalesDashboardContext(DbContextOptions<SalesDashboardContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Usuarios> Usuarios { get; set; }

    public virtual DbSet<Clientes> Clientes { get; set; }

    public virtual DbSet<Ventas> Ventas { get; set; }

    public virtual DbSet<Pagos> Pagos { get; set; }

    public virtual DbSet<Refreshtokenusuario> Refreshtokenusuario { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder
            .UseCollation("utf8mb4_0900_ai_ci")
            .HasCharSet("utf8mb4");

        modelBuilder.Entity<Usuarios>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("usuarios");

            entity.HasIndex(e => e.Correo, "correo_unique").IsUnique();

            entity.Property(e => e.Nombre).HasMaxLength(100);
            entity.Property(e => e.Correo).HasMaxLength(100);
            entity.Property(e => e.PasswordHash).HasMaxLength(64);
        });

        modelBuilder.Entity<Clientes>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("clientes");

            entity.Property(e => e.Nombre).HasMaxLength(100);
            entity.Property(e => e.Telefono).HasMaxLength(20);
            entity.Property(e => e.Correo).HasMaxLength(100);
            entity.Property(e => e.Direccion).HasMaxLength(200);
        });

        modelBuilder.Entity<Ventas>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("ventas");

            entity.HasIndex(e => e.IdCliente, "fkClienteVenta");

            entity.Property(e => e.Total).HasPrecision(10, 2);
            entity.Property(e => e.FechaVenta).HasColumnType("datetime");

            entity.HasOne(d => d.IdClienteNavigation).WithMany(p => p.Ventas)
                .HasForeignKey(d => d.IdCliente)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("fkClienteVenta");
        });

        modelBuilder.Entity<Pagos>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("pagos");

            entity.HasIndex(e => e.IdVenta, "fkVentaPago");

            entity.Property(e => e.Monto).HasPrecision(10, 2);
            entity.Property(e => e.Metodo).HasMaxLength(50);
            entity.Property(e => e.FechaPago).HasColumnType("datetime");

            entity.HasOne(d => d.IdVentaNavigation).WithMany(p => p.Pagos)
                .HasForeignKey(d => d.IdVenta)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("fkVentaPago");
        });

        modelBuilder.Entity<Refreshtokenusuario>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("refreshtokenusuario");

            entity.HasIndex(e => e.IdUsuario, "fkUsuarioToken");

            entity.Property(e => e.FechaVigencia).HasColumnType("datetime");
            entity.Property(e => e.Token).HasMaxLength(64);

            entity.HasOne(d => d.IdUsuarioNavigation).WithMany(p => p.Refreshtokenusuario)
                .HasForeignKey(d => d.IdUsuario)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("fkUsuarioToken");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
