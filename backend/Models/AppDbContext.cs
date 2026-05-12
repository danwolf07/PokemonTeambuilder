using Microsoft.EntityFrameworkCore;

namespace PokemonTeamBuilderApi.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Equipo> Equipos { get; set; }
        public DbSet<PokemonAsignado> Pokemons_Asignados { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<PokemonAsignado>()
                .HasOne(p => p.Equipo)
                .WithMany(e => e.Pokemons)
                .HasForeignKey(p => p.IdEquipo)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
