using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PokemonTeamBuilderApi.Models;

namespace PokemonTeamBuilderApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EquiposController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EquiposController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/equipos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Equipo>>> GetEquipos()
        {
            return await _context.Equipos.Include(e => e.Pokemons)
                                         .Where(e => !e.EsOficial)
                                         .ToListAsync();
        }

        // GET: api/equipos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Equipo>> GetEquipo(int id)
        {
            var equipo = await _context.Equipos.Include(e => e.Pokemons)
                                               .FirstOrDefaultAsync(e => e.IdEquipo == id);

            if (equipo == null)
            {
                return NotFound();
            }

            return equipo;
        }

        // GET: api/equipos/top10
        [HttpGet("top10")]
        public async Task<ActionResult<IEnumerable<Equipo>>> GetTop10Equipos()
        {
            var top10 = await _context.Equipos
                .Include(e => e.Pokemons)
                .Where(e => e.EsOficial)
                .OrderByDescending(e => e.VictoriasTorneo)
                .Take(10)
                .ToListAsync();

            return top10;
        }

        // POST: api/equipos
        [HttpPost]
        public async Task<ActionResult<Equipo>> PostEquipo(Equipo equipo)
        {
            equipo.EsOficial = false; // El usuario nunca crea equipos oficiales
            _context.Equipos.Add(equipo);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetEquipo", new { id = equipo.IdEquipo }, equipo);
        }

        // POST: api/equipos/5/copiar
        [HttpPost("{id}/copiar")]
        public async Task<ActionResult<Equipo>> CopiarEquipo(int id)
        {
            var equipoOriginal = await _context.Equipos.Include(e => e.Pokemons)
                                                       .FirstOrDefaultAsync(e => e.IdEquipo == id);

            if (equipoOriginal == null)
            {
                return NotFound();
            }

            var nuevoEquipo = new Equipo
            {
                NombreEquipo = equipoOriginal.NombreEquipo + " (Copia)",
                NombreEntrenador = "Jugador",
                VictoriasTorneo = 0,
                DerrotasTorneo = 0,
                EsOficial = false,
                Pokemons = new List<PokemonAsignado>()
            };

            if (equipoOriginal.Pokemons != null)
            {
                foreach (var p in equipoOriginal.Pokemons)
                {
                    nuevoEquipo.Pokemons.Add(new PokemonAsignado
                    {
                        Especie = p.Especie,
                        Objeto = p.Objeto,
                        Naturaleza = p.Naturaleza,
                        Habilidad = p.Habilidad,
                        EvHP = p.EvHP,
                        EvAtaque = p.EvAtaque,
                        EvDefensa = p.EvDefensa,
                        EvAtqEspecial = p.EvAtqEspecial,
                        EvDefEspecial = p.EvDefEspecial,
                        EvVelocidad = p.EvVelocidad,
                        Movimiento1 = p.Movimiento1,
                        Movimiento2 = p.Movimiento2,
                        Movimiento3 = p.Movimiento3,
                        Movimiento4 = p.Movimiento4
                    });
                }
            }

            _context.Equipos.Add(nuevoEquipo);
            await _context.SaveChangesAsync();

            return Ok(nuevoEquipo);
        }

        // PUT: api/equipos/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEquipo(int id, Equipo equipo)
        {
            if (id != equipo.IdEquipo)
            {
                return BadRequest();
            }

            _context.Entry(equipo).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EquipoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/equipos/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEquipo(int id)
        {
            var equipo = await _context.Equipos.FindAsync(id);
            if (equipo == null)
            {
                return NotFound();
            }

            _context.Equipos.Remove(equipo);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // POST: api/Equipos/comparar
        [HttpPost("comparar")]
        public async Task<ActionResult<object>> CompararEquipos([FromBody] CompararRequest request)
        {
            var equipoA = await _context.Equipos.Include(e => e.Pokemons_Asignados).FirstOrDefaultAsync(e => e.IdEquipo == request.IdEquipoA);
            var equipoB = await _context.Equipos.Include(e => e.Pokemons_Asignados).FirstOrDefaultAsync(e => e.IdEquipo == request.IdEquipoB);

            if (equipoA == null || equipoB == null) return NotFound("Uno o ambos equipos no existen.");

            string analisis = PokemonBattleAnalyzer.AnalizarCombate(equipoA, equipoB);
            
            return new { analisis = analisis };
        }

        private bool EquipoExists(int id)
        {
            return _context.Equipos.Any(e => e.IdEquipo == id);
        }
    }

    public class CompararRequest
    {
        public int IdEquipoA { get; set; }
        public int IdEquipoB { get; set; }
    }
}
