using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PokemonTeamBuilderApi.Models;

namespace PokemonTeamBuilderApi.Controllers
{
    [Route("api/ia/[controller]")]
    [ApiController]
    public class CoachController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CoachController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/ia/coach
        [HttpPost]
        public async Task<ActionResult<object>> AnalizarEquipo([FromBody] EquipoRequest request)
        {
            var equipo = await _context.Equipos.Include(e => e.Pokemons)
                                               .FirstOrDefaultAsync(e => e.IdEquipo == request.IdEquipo);

            if (equipo == null)
            {
                return NotFound(new { mensaje = "Equipo no encontrado" });
            }

            int numPokemons = equipo.Pokemons?.Count ?? 0;
            string consejo = "";

            if (numPokemons == 0)
            {
                consejo = "Tu equipo está vacío. Un buen equipo competitivo suele tener 6 Pokémon bien balanceados en roles (Sweepers, Tanks, Supports).";
            }
            else if (numPokemons < 6)
            {
                consejo = $"Tienes {numPokemons} Pokémon. Te faltan {6 - numPokemons} para completar el equipo. Considera agregar un buen pivot o alguien que ponga entry hazards.";
            }
            else
            {
                consejo = "¡Tienes un equipo completo! Recuerda siempre revisar las sinergias de tipos y asegurarte de tener respuestas sólidas contra el meta actual. ¡Buena suerte en tus torneos!";
            }

            // Aquí se conectaría con la API real de OpenAI/Gemini en un entorno de producción.
            // Ejemplo:
            // var prompt = $"Analiza este equipo de Pokemon: {string.Join(", ", equipo.Pokemons.Select(p => p.Especie))}";
            // var respuesta = await _aiService.GenerateTextAsync(prompt);

            return Ok(new { consejo = consejo });
        }
    }

    public class EquipoRequest
    {
        public int IdEquipo { get; set; }
    }
}
