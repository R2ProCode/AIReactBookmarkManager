using Microsoft.EntityFrameworkCore;

namespace AIReactBookmarkManager.Data;

public class AIReactBookmarkManagerDataContext : DbContext
{
    public DbSet<AppUser> Users { get; set; }
    public DbSet<Bookmark> Bookmarks { get; set; }
    private readonly string _connectionString;

    public AIReactBookmarkManagerDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AppUser>().HasIndex(user => user.Email).IsUnique();
        modelBuilder.Entity<AppUser>().Property(user => user.Email).HasMaxLength(254);
        modelBuilder.Entity<AppUser>().Property(user => user.FirstName).HasMaxLength(100);
        modelBuilder.Entity<AppUser>().Property(user => user.LastName).HasMaxLength(100);
        modelBuilder.Entity<AppUser>().Property(user => user.PasswordHash).HasMaxLength(100);
        modelBuilder.Entity<Bookmark>().Property(bookmark => bookmark.Title).HasMaxLength(200);
        modelBuilder.Entity<Bookmark>().Property(bookmark => bookmark.Url).HasMaxLength(2000);
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
