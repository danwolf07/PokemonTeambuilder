using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace PokemonTeamBuilderApi.Models
{
    public class PokemonAsignado
    {
        [Key]
        public int IdRegistro { get; set; }

        public int IdEquipo { get; set; }

        [Required]
        [StringLength(50)]
        public string Especie { get; set; } = string.Empty;

        public int Nivel { get; set; } = 50;

        [StringLength(50)]
        public string? Objeto { get; set; }

        [StringLength(50)]
        public string? Naturaleza { get; set; }

        [StringLength(50)]
        public string? Habilidad { get; set; }

        public int EvHP { get; set; } = 0;
        public int EvAtaque { get; set; } = 0;
        public int EvDefensa { get; set; } = 0;
        public int EvAtqEspecial { get; set; } = 0;
        public int EvDefEspecial { get; set; } = 0;
        public int EvVelocidad { get; set; } = 0;

        [StringLength(50)]
        public string? Movimiento1 { get; set; }
        [StringLength(50)]
        public string? Movimiento2 { get; set; }
        [StringLength(50)]
        public string? Movimiento3 { get; set; }
        [StringLength(50)]
        public string? Movimiento4 { get; set; }

        [JsonIgnore]
        [ForeignKey("IdEquipo")]
        public Equipo? Equipo { get; set; }
    }
}
