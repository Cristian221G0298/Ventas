using SalesAPI.Models.Entities;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace SalesAPI.Repositories
{
    public class Repository<T> where T : class
    {
        private readonly SalesDashboardContext _context;
        private readonly DbSet<T> tabla;

        public Repository(SalesDashboardContext context)
        {
            _context = context;
            tabla = context.Set<T>();
        }

        public IQueryable<T> GetAll() =>
            tabla;

        public IQueryable<T> Find(Expression<Func<T, bool>> predicate) =>
            tabla.Where(predicate);

        public T? GetById(int id) =>
            tabla.Find(id);

        public void Add(T entity) =>
            tabla.Add(entity);

        public void Update(T entity) =>
            tabla.Update(entity);

        public void Delete(T entity) =>
            tabla.Remove(entity);

        public void SaveChanges() =>
            _context.SaveChanges();
    }
}
