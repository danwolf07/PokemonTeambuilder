using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PokemonTeamBuilderApi.Models;

namespace PokemonTeamBuilderApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PokemonController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PokemonController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/pokemon
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PokemonAsignado>>> GetPokemons()
        {
            return await _context.Pokemons_Asignados.ToListAsync();
        }

        // GET: api/pokemon/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PokemonAsignado>> GetPokemonAsignado(int id)
        {
            var pokemonAsignado = await _context.Pokemons_Asignados.FindAsync(id);

            if (pokemonAsignado == null)
            {
                return NotFound();
            }

            return pokemonAsignado;
        }

        // POST: api/pokemon
        [HttpPost]
        public async Task<ActionResult<PokemonAsignado>> PostPokemonAsignado(PokemonAsignado pokemon)
        {
            // Validacion estricta de EVs
            int sumaEvs = pokemon.EvHP + pokemon.EvAtaque + pokemon.EvDefensa + 
                          pokemon.EvAtqEspecial + pokemon.EvDefEspecial + pokemon.EvVelocidad;

            if (sumaEvs > 510)
            {
                return BadRequest(new { mensaje = $"Error: La suma de EVs supera el límite de 510. Total enviado: {sumaEvs}" });
            }

            _context.Pokemons_Asignados.Add(pokemon);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPokemonAsignado", new { id = pokemon.IdRegistro }, pokemon);
        }

        // PUT: api/pokemon/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPokemonAsignado(int id, PokemonAsignado pokemon)
        {
            if (id != pokemon.IdRegistro)
            {
                return BadRequest();
            }

            // Validacion estricta de EVs
            int sumaEvs = pokemon.EvHP + pokemon.EvAtaque + pokemon.EvDefensa + 
                          pokemon.EvAtqEspecial + pokemon.EvDefEspecial + pokemon.EvVelocidad;

            if (sumaEvs > 510)
            {
                return BadRequest(new { mensaje = $"Error: La suma de EVs supera el límite de 510. Total enviado: {sumaEvs}" });
            }

            _context.Entry(pokemon).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PokemonAsignadoExists(id))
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

        // DELETE: api/pokemon/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePokemonAsignado(int id)
        {
            var pokemonAsignado = await _context.Pokemons_Asignados.FindAsync(id);
            if (pokemonAsignado == null)
            {
                return NotFound();
            }

            _context.Pokemons_Asignados.Remove(pokemonAsignado);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PokemonAsignadoExists(int id)
        {
            return _context.Pokemons_Asignados.Any(e => e.IdRegistro == id);
        }
    }
}
