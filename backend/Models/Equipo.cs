using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace PokemonTeamBuilderApi.Models
{
    public class Equipo
    {
        [Key]
        public int IdEquipo { get; set; }

        [Required]
        [StringLength(100)]
        public string NombreEquipo { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string NombreEntrenador { get; set; } = string.Empty;

        public int VictoriasTorneo { get; set; } = 0;

        public int DerrotasTorneo { get; set; } = 0;

        public bool EsOficial { get; set; } = false;

        public ICollection<PokemonAsignado>? Pokemons { get; set; }
    }
}
