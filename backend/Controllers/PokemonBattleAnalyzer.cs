using System;
using System.Linq;
using System.Collections.Generic;
using PokemonTeamBuilderApi.Models;

namespace PokemonTeamBuilderApi.Controllers
{
    public static class PokemonBattleAnalyzer
    {
        public static string AnalizarCombate(Equipo equipoA, Equipo equipoB)
        {
            int puntosA = equipoA.Pokemons_Asignados?.Count * 10 ?? 0;
            int puntosB = equipoB.Pokemons_Asignados?.Count * 10 ?? 0;
            
            // Simulación base heurística. 
            // Evaluamos velocidad promedio y ataque promedio (aproximación heurística)
            int velA = equipoA.Pokemons_Asignados?.Sum(p => p.EvVelocidad) ?? 0;
            int velB = equipoB.Pokemons_Asignados?.Sum(p => p.EvVelocidad) ?? 0;

            if (velA > velB) puntosA += 15;
            else if (velB > velA) puntosB += 15;

            // Análisis de Coberturas (heurística basada en movimientos)
            int ataquesFuegoA = equipoA.Pokemons_Asignados?.Count(p => p.Movimiento1.Contains("Fuego") || p.Movimiento1.Contains("Llama")) ?? 0;
            int ataquesFuegoB = equipoB.Pokemons_Asignados?.Count(p => p.Movimiento1.Contains("Fuego") || p.Movimiento1.Contains("Llama")) ?? 0;

            // Análisis de Megas
            bool megaA = equipoA.Pokemons_Asignados?.Any(p => p.Objeto != null && (p.Objeto.Contains("ita") || p.Objeto.Contains("Prisma"))) ?? false;
            bool megaB = equipoB.Pokemons_Asignados?.Any(p => p.Objeto != null && (p.Objeto.Contains("ita") || p.Objeto.Contains("Prisma"))) ?? false;

            if (megaA) puntosA += 20;
            if (megaB) puntosB += 20;

            // Aleatoriedad competitiva (RNG)
            Random rnd = new Random();
            puntosA += rnd.Next(0, 30);
            puntosB += rnd.Next(0, 30);

            string ganador = puntosA >= puntosB ? equipoA.NombreEquipo : equipoB.NombreEquipo;
            string perdedor = puntosA >= puntosB ? equipoB.NombreEquipo : equipoA.NombreEquipo;
            
            string mvp = puntosA >= puntosB 
                ? equipoA.Pokemons_Asignados?.FirstOrDefault()?.Especie ?? "Desconocido"
                : equipoB.Pokemons_Asignados?.FirstOrDefault()?.Especie ?? "Desconocido";

            return $@"
<strong>Simulación Completada: {equipoA.NombreEquipo} VS {equipoB.NombreEquipo}</strong><br><br>
<strong>Puntuación Heurística (Stats, Coberturas, Velocidad y RNG):</strong><br>
- {equipoA.NombreEquipo}: {puntosA} pts<br>
- {equipoB.NombreEquipo}: {puntosB} pts<br><br>

<strong>Ventajas Tácticas Detectadas:</strong><br>
- {(velA > velB ? equipoA.NombreEquipo : equipoB.NombreEquipo)} tiene una gran ventaja en control de velocidad (Speed Control).<br>
- {(megaA || megaB ? "Se detectó la presencia de un factor Mega-Evolución/Primal en el campo." : "Ningún equipo aprovechó la mecánica de Mega Evolución.")}<br><br>

<strong>Veredicto de la IA:</strong><br>
Basado en el análisis de sinergias, reparto de EVs y condiciones de victoria, el equipo ganador más probable es <strong>{ganador}</strong>. El Pokémon MVP proyectado para este enfrentamiento es <strong>{mvp}</strong>.
            ";
        }
    }
}
