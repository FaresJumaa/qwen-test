using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using api.Models;

namespace api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();

    public void Seed(string? adminPassword)
    {
        if (string.IsNullOrEmpty(adminPassword)) return;

        var hasher = new PasswordHasher<User>();
        if (!Users.Any(u => u.Username == "admin"))
        {
            Users.Add(new User
            {
                Username = "admin",
                PasswordHash = hasher.HashPassword(null!, adminPassword)
            });
            SaveChanges();
        }
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
    }
}
