const API_URL = 'http://localhost:5000/api';
let currentTeamPokemons = [];

const nameMap = {
    'calyrexs': 'calyrexshadow', 'calyrexi': 'calyrexice', 'urshifur': 'urshifurapidstrike', 'urshifus': 'urshifu',
    'zamazentac': 'zamazentacrowned', 'zacianc': 'zaciancrowned', 'lilliganth': 'lilliganthisui', 'ursalunabm': 'ursalunabloodmoon',
    'palkiao': 'palkiaorigin', 'landorust': 'landorustherian', 'landorusi': 'landorus', 'electrofurioso': 'ragingbolt',
    'flamafuria': 'gougingfire', 'chiyu': 'chiyu', 'chienpao': 'chienpao', 'tinglu': 'tinglu', 'wochien': 'wochien',
    'fluttermane': 'fluttermane', 'ogerpon': 'ogerpon', 'ogerponh': 'ogerponhearthflame', 'ogerponw': 'ogerponwellspring',
    'ogerponc': 'ogerponcornerstone', 'ursaluna': 'ursaluna', 'ironhands': 'ironhands', 'ironbundle': 'ironbundle',
    'ironvaliant': 'ironvaliant', 'kingambit': 'kingambit', 'gholdengo': 'gholdengo'
};

const tiposEs = {
    normal: 'Normal', fighting: 'Lucha', flying: 'Volador', poison: 'Veneno',
    ground: 'Tierra', rock: 'Roca', bug: 'Bicho', ghost: 'Fantasma',
    steel: 'Acero', fire: 'Fuego', water: 'Agua', grass: 'Planta',
    electric: 'Eléctrico', psychic: 'Psíquico', ice: 'Hielo', dragon: 'Dragón',
    dark: 'Siniestro', fairy: 'Hada', stellar: 'Estelar'
};

function obtenerNombreLimpio(nombre) {
    if (!nombre) return '';
    let cleanName = nombre.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (nameMap[cleanName]) cleanName = nameMap[cleanName];
    return cleanName;
}

function obtenerImagenPokemon(nombre) {
    return `https://play.pokemonshowdown.com/sprites/ani/${obtenerNombreLimpio(nombre)}.gif`;
}

function obtenerImagenFallback(nombre) {
    if (!nombre) return '';
    // PokemonDB requiere los guiones que tiene PokeAPI (ej. chi-yu)
    let dbName = nombre.toLowerCase();
    // Mapeo manual si hay diferencias muy grandes, pero la mayoría usan el nombre de PokeAPI
    const dbMap = {
        'urshifu-rapid-strike': 'urshifu-rapid-strike-style',
        'calyrex-ice': 'calyrex-ice-rider',
        'calyrex-shadow': 'calyrex-shadow-rider',
        'ogerpon-hearthflame-mask': 'ogerpon-hearthflame',
        'ogerpon-wellspring-mask': 'ogerpon-wellspring',
        'ogerpon-cornerstone-mask': 'ogerpon-cornerstone'
    };
    if (dbMap[dbName]) dbName = dbMap[dbName];
    return `https://img.pokemondb.net/sprites/home/normal/${dbName}.png`;
}

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');

    if (sectionId === 'dashboard') cargarEquipos();
    if (sectionId === 'hallOfFame') cargarTop10();
    if (sectionId === 'comparador') cargarListasComparador();
}

let equiposComparadorData = [];

async function cargarListasComparador() {
    try {
        const resOficiales = await fetch(`${API_URL}/Equipos/oficiales`);
        const oficiales = await resOficiales.json();
        const resGuardados = await fetch(`${API_URL}/Equipos`);
        const guardados = await resGuardados.json();
        
        equiposComparadorData = [...oficiales, ...guardados];
        
        const selA = document.getElementById('comp-equipo-a');
        const selB = document.getElementById('comp-equipo-b');
        
        let options = '<option value="">Elige un equipo...</option>';
        equiposComparadorData.forEach(eq => {
            options += `<option value="${eq.idEquipo}">${eq.nombreEquipo} (${eq.esOficial ? 'Top' : 'Tuyo'})</option>`;
        });
        
        selA.innerHTML = options;
        selB.innerHTML = options;
    } catch (e) {
        console.error("Error cargando equipos para el comparador", e);
    }
}

async function compararEquipos() {
    const idA = document.getElementById('comp-equipo-a').value;
    const idB = document.getElementById('comp-equipo-b').value;
    
    if (!idA || !idB) return alert("Por favor selecciona dos equipos");
    
    document.getElementById('resultado-comparacion').style.display = 'block';
    document.getElementById('comp-contenido').innerHTML = "<em>Analizando combate (procesando IA Heurística)...</em>";
    
    try {
        const res = await fetch(`${API_URL}/Equipos/comparar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idEquipoA: parseInt(idA), idEquipoB: parseInt(idB) })
        });
        
        const data = await res.json();
        document.getElementById('comp-contenido').innerHTML = data.analisis.replace(/\n/g, '<br>');
    } catch (e) {
        console.error("Error en comparador", e);
        document.getElementById('comp-contenido').innerHTML = "<span class='error-text'>Error al conectar con la IA de análisis.</span>";
    }
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    cargarEquipos();
    setupEvSliders();
    cargarListaPokemon();
    cargarDatosGraphQL();
    inicializarNaturalezas();

    // Evento para cargar stats base cuando se escribe/selecciona una especie
    const pokeInput = document.getElementById('poke-especie');
    if (pokeInput) {
        pokeInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val.length >= 3 || pokemonGlobalList.includes(val.toLowerCase())) {
                buscarStatsPokemon(val);
            } else {
                document.getElementById('base-stats-container').classList.add('hidden');
            }
        });
    }

    const natureSelect = document.getElementById('poke-naturaleza');
    if (natureSelect) {
        natureSelect.addEventListener('change', () => {
            if (currentBaseStats) renderizarBaseStats(currentBaseStats, document.getElementById('poke-especie').value);
        });
    }

    const habSelect = document.getElementById('poke-habilidad');
    if (habSelect) {
        habSelect.addEventListener('change', (e) => {
            const desc = e.target.options[e.target.selectedIndex]?.dataset?.desc || '';
            document.getElementById('habilidad-desc').innerText = desc;
        });
    }

    ['poke-mov1', 'poke-mov2', 'poke-mov3', 'poke-mov4'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', (e) => {
                const searchKey = e.target.value.toLowerCase().trim();
                const moveData = globalMovesData[searchKey];
                const descEl = document.getElementById(id.replace('poke-', 'desc-'));
                if (moveData && descEl) {
                    const typeEs = tiposEs[moveData.type] || moveData.type;
                    const catEs = moveData.category === 'physical' ? 'Físico' : (moveData.category === 'special' ? 'Especial' : 'Estado');
                    descEl.innerHTML = `<strong>${typeEs} | ${catEs} | Pot: ${moveData.power} | Prec: ${moveData.accuracy}</strong><br>${moveData.desc}`;
                } else if (descEl) {
                    descEl.innerHTML = '';
                }
            });
        }
    });

    const pokeNivel = document.getElementById('poke-nivel');
    if (pokeNivel) {
        pokeNivel.addEventListener('input', () => {
            if (currentBaseStats) renderizarBaseStats(currentBaseStats, document.getElementById('poke-especie').value);
        });
    }
});

// --- POKÉAPI (Búsqueda y Stats) ---
let pokemonGlobalList = [];

async function cargarListaPokemon() {
    try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1302');
        const data = await res.json();
        pokemonGlobalList = data.results.map(p => p.name);
        
        const datalist = document.getElementById('pokemon-list');
        datalist.innerHTML = '';
        pokemonGlobalList.forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            datalist.appendChild(option);
        });
    } catch (error) {
        console.error('Error cargando lista de Pokémon:', error);
    }
}

let globalMovesData = {};
let globalItemsData = {};

const megaStones = {
    'venusaur-mega': 'Venusaurita', 'charizard-mega-x': 'Charizardita X', 'charizard-mega-y': 'Charizardita Y',
    'blastoise-mega': 'Blastoisita', 'alakazam-mega': 'Alakazamita', 'gengar-mega': 'Gengarita',
    'kangaskhan-mega': 'Kangaskhanita', 'pinsir-mega': 'Pinsirita', 'gyarados-mega': 'Gyaradosita',
    'aerodactyl-mega': 'Aerodactylita', 'mewtwo-mega-x': 'Mewtwoita X', 'mewtwo-mega-y': 'Mewtwoita Y',
    'ampharos-mega': 'Ampharosita', 'scizor-mega': 'Scizorita', 'heracross-mega': 'Heracrossita',
    'houndoom-mega': 'Houndoomita', 'tyranitar-mega': 'Tyranitarita', 'blaziken-mega': 'Blazikenita',
    'gardevoir-mega': 'Gardevoirita', 'mawile-mega': 'Mawilita', 'aggron-mega': 'Aggronita',
    'medicham-mega': 'Medichamita', 'manectric-mega': 'Manectricita', 'banette-mega': 'Banettita',
    'absol-mega': 'Absolita', 'garchomp-mega': 'Garchompita', 'lucario-mega': 'Lucarita',
    'abomasnow-mega': 'Abomasnowita', 'beedrill-mega': 'Beedrillita', 'pidgeot-mega': 'Pidgeotita',
    'slowbro-mega': 'Slowbronita', 'steelix-mega': 'Steelixita', 'sceptile-mega': 'Sceptilita',
    'swampert-mega': 'Swampertita', 'sableye-mega': 'Sableynita', 'sharpedo-mega': 'Sharpedonita',
    'camerupt-mega': 'Cameruptita', 'altaria-mega': 'Altarianita', 'glalie-mega': 'Glalita',
    'salamence-mega': 'Salamencita', 'metagross-mega': 'Metagrossita', 'latias-mega': 'Latiasita',
    'latios-mega': 'Latiosita', 'rayquaza-mega': 'Meteorito', 'lopunny-mega': 'Lopunnita',
    'gallade-mega': 'Galladita', 'audino-mega': 'Audinita', 'diancie-mega': 'Diancita',
    'groudon-primal': 'Prisma Rojo', 'kyogre-primal': 'Prisma Azul'
};

async function cargarDatosGraphQL() {
    const query = {
        query: `query {
            pokemon_v2_item { 
                pokemon_v2_itemnames(where: {language_id: {_eq: 7}}) { name } 
                pokemon_v2_itemflavortexts(where: {language_id: {_eq: 7}}, limit: 1) { flavor_text }
            }
            pokemon_v2_move { 
                power 
                accuracy 
                pokemon_v2_movedamageclass { name } 
                pokemon_v2_type { name } 
                pokemon_v2_movenames(where: {language_id: {_eq: 7}}) { name } 
                pokemon_v2_moveflavortexts(where: {language_id: {_eq: 7}}, limit: 1) { flavor_text } 
            }
        }`
    };
    try {
        const res = await fetch("https://beta.pokeapi.co/graphql/v1beta", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(query)
        });
        const json = await res.json();
        
        const items = json.data.pokemon_v2_item;
        const itemList = document.getElementById('item-list');
        items.forEach(i => {
            const nameEs = i.pokemon_v2_itemnames[0]?.name;
            if (nameEs) {
                globalItemsData[nameEs.toLowerCase()] = i.pokemon_v2_itemflavortexts[0]?.flavor_text?.replace(/\n/g, ' ') || 'Sin descripción disponible.';
                itemList.innerHTML += `<option value="${nameEs}">`;
            }
        });
        
        const elObj = document.getElementById('poke-objeto');
        if (elObj) {
            elObj.addEventListener('input', (e) => {
                const searchKey = e.target.value.toLowerCase().trim();
                const desc = globalItemsData[searchKey];
                const descEl = document.getElementById('desc-objeto');
                if (desc && descEl) descEl.innerText = desc;
                else if (descEl) descEl.innerText = '';
            });
        }

        const moves = json.data.pokemon_v2_move;
        const moveList = document.getElementById('move-list');
        moves.forEach(m => {
            const nameEs = m.pokemon_v2_movenames[0]?.name;
            if (nameEs) {
                globalMovesData[nameEs.toLowerCase()] = {
                    power: m.power || '-',
                    accuracy: m.accuracy || '-',
                    category: m.pokemon_v2_movedamageclass?.name || 'status',
                    type: m.pokemon_v2_type?.name || 'normal',
                    desc: m.pokemon_v2_moveflavortexts[0]?.flavor_text?.replace(/\n/g, ' ') || ''
                };
                moveList.innerHTML += `<option value="${nameEs}">`;
            }
        });
    } catch (e) {
        console.error("Error GraphQL", e);
    }
}

const naturesMap = {
    "Fuerte": { plus: null, minus: null }, "Osada": { plus: "defense", minus: "attack" },
    "Miedosa": { plus: "speed", minus: "attack" }, "Modesta": { plus: "special-attack", minus: "attack" },
    "Serena": { plus: "special-defense", minus: "attack" }, "Huraña": { plus: "attack", minus: "defense" },
    "Dócil": { plus: null, minus: null }, "Activa": { plus: "speed", minus: "defense" },
    "Afable": { plus: "special-attack", minus: "defense" }, "Amable": { plus: "special-defense", minus: "defense" },
    "Audaz": { plus: "attack", minus: "speed" }, "Plácida": { plus: "defense", minus: "speed" },
    "Seria": { plus: null, minus: null }, "Mansa": { plus: "special-attack", minus: "speed" },
    "Grosera": { plus: "special-defense", minus: "speed" }, "Firme": { plus: "attack", minus: "special-attack" },
    "Firmeza": { plus: "attack", minus: "special-attack" }, "Agitada": { plus: "defense", minus: "special-attack" },
    "Alegre": { plus: "speed", minus: "special-attack" }, "Tímida": { plus: null, minus: null },
    "Cauta": { plus: "special-defense", minus: "special-attack" }, "Pícara": { plus: "attack", minus: "special-defense" },
    "Floja": { plus: "defense", minus: "special-defense" }, "Ingenua": { plus: "speed", minus: "special-defense" },
    "Alocada": { plus: "special-attack", minus: "special-defense" }, "Rara": { plus: null, minus: null }
};

function inicializarNaturalezas() {
    const select = document.getElementById('poke-naturaleza');
    if (!select) return;
    Object.keys(naturesMap).forEach(nat => {
        if (nat === "Firmeza") return; // Skip duplicate for dropdown
        select.innerHTML += `<option value="${nat}">${nat}</option>`;
    });
}

let searchTimeout = null;
let currentBaseStats = null;

async function buscarStatsPokemon(nombre) {
    if (!nombre) return;
    const query = nombre.toLowerCase().replace(/[^a-z0-9-]/g, '');
    
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(async () => {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            if (!res.ok) {
                document.getElementById('base-stats-container').classList.add('hidden');
                document.getElementById('poke-tipos').innerText = '';
                document.getElementById('btn-añadir-pokemon').disabled = true;
                currentBaseStats = null;
                return;
            }
            
            const data = await res.json();
            currentBaseStats = data.stats;
            renderizarBaseStats(data.stats, data.name);
            
            const types = data.types.map(t => tiposEs[t.type.name] || t.type.name);
            document.getElementById('poke-tipos').innerText = `Tipos: ${types.join(' / ')}`;
            document.getElementById('btn-añadir-pokemon').disabled = false;
            document.getElementById('error-msg').innerText = '';

            const objInput = document.getElementById('poke-objeto');
            const descObj = document.getElementById('desc-objeto');
            if (megaStones[data.name]) {
                objInput.value = megaStones[data.name];
                objInput.disabled = true;
                descObj.innerText = "Este Pokémon necesita este objeto obligatoriamente para Mega Evolucionar/Regresión Primigenia.";
            } else {
                objInput.disabled = false;
                if(objInput.value && globalItemsData[objInput.value.toLowerCase()]) {
                    descObj.innerText = globalItemsData[objInput.value.toLowerCase()];
                } else {
                    descObj.innerText = '';
                }
            }

            // Cargar habilidades
            const habUrls = data.abilities.map(a => a.ability.url);
            cargarHabilidades(habUrls);
        } catch (error) {
            console.error('Error buscando stats:', error);
        }
    }, 300);
}

async function cargarHabilidades(urls) {
    const select = document.getElementById('poke-habilidad');
    select.innerHTML = '<option value="">Cargando...</option>';
    select.disabled = true;
    document.getElementById('habilidad-desc').innerText = '';

    try {
        const fetchs = urls.map(url => fetch(url).then(r => r.json()));
        const results = await Promise.all(fetchs);

        select.innerHTML = '<option value="">Selecciona Habilidad</option>';
        results.forEach(hab => {
            const nameEs = hab.names.find(n => n.language.name === 'es')?.name || hab.name;
            const descEs = hab.flavor_text_entries.find(f => f.language.name === 'es')?.flavor_text || '';
            const option = document.createElement('option');
            option.value = nameEs;
            option.dataset.desc = descEs.replace(/\n/g, ' ');
            option.innerText = nameEs;
            select.appendChild(option);
        });
        select.disabled = false;
    } catch (e) {
        select.innerHTML = '<option value="">Error</option>';
    }
}

function renderizarBaseStats(stats, nombre) {
    const container = document.getElementById('base-stats-container');
    container.classList.remove('hidden');
    
    let hpBase = stats.find(s => s.stat.name === 'hp').base_stat;
    let atkBase = stats.find(s => s.stat.name === 'attack').base_stat;
    let defBase = stats.find(s => s.stat.name === 'defense').base_stat;
    let spaBase = stats.find(s => s.stat.name === 'special-attack').base_stat;
    let spdBase = stats.find(s => s.stat.name === 'special-defense').base_stat;
    let speBase = stats.find(s => s.stat.name === 'speed').base_stat;

    const nivel = parseInt(document.getElementById('poke-nivel')?.value) || 50;

    const evHp = parseInt(document.getElementById('ev-hp')?.value) || 0;
    const evAtk = parseInt(document.getElementById('ev-ataque')?.value) || 0;
    const evDef = parseInt(document.getElementById('ev-defensa')?.value) || 0;
    const evSpa = parseInt(document.getElementById('ev-atqesp')?.value) || 0;
    const evSpd = parseInt(document.getElementById('ev-defesp')?.value) || 0;
    const evSpe = parseInt(document.getElementById('ev-velocidad')?.value) || 0;

    const calcHp = Math.floor(((2 * hpBase + 31 + Math.floor(evHp / 4)) * nivel) / 100) + nivel + 10;
    const calcOther = (base, ev) => Math.floor(((2 * base + 31 + Math.floor(ev / 4)) * nivel) / 100) + 5;

    let atk = calcOther(atkBase, evAtk);
    let def = calcOther(defBase, evDef);
    let spa = calcOther(spaBase, evSpa);
    let spd = calcOther(spdBase, evSpd);
    let spe = calcOther(speBase, evSpe);

    const natureVal = document.getElementById('poke-naturaleza')?.value;
    const nature = naturesMap[natureVal];

    const applyNature = (statName, val) => {
        if (!nature) return { val, class: '' };
        if (nature.plus === statName) return { val: Math.floor(val * 1.1), class: 'nature-plus' };
        if (nature.minus === statName) return { val: Math.floor(val * 0.9), class: 'nature-minus' };
        return { val, class: '' };
    };

    const atkData = applyNature('attack', atk);
    const defData = applyNature('defense', def);
    const spaData = applyNature('special-attack', spa);
    const spdData = applyNature('special-defense', spd);
    const speData = applyNature('speed', spe);
    
    const barMax = Math.max(calcHp, nivel * 4.5);
    
    const getBarColor = (val, natureClass) => {
        if (natureClass === 'nature-plus') return '#2ecc71';
        if (natureClass === 'nature-minus') return '#e74c3c';
        const ratio = val / (nivel * 4);
        if (ratio < 0.6) return '#ff4d4d';
        if (ratio < 0.9) return '#ffa64d';
        if (ratio < 1.1) return '#f4d03f';
        return '#2ecc71';
    };

    container.innerHTML = `
        <h4>Stats a Nivel ${nivel}</h4>
        <div class="stats-grid">
            <div class="stat-row"><div class="stat-label">HP</div><div class="stat-val">${calcHp}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(calcHp/barMax)*100}%; background: ${getBarColor(calcHp, '')};"></div></div></div>
            <div class="stat-row ${atkData.class}"><div class="stat-label">Ataque</div><div class="stat-val">${atkData.val}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(atkData.val/barMax)*100}%; background: ${getBarColor(atkData.val, atkData.class)};"></div></div></div>
            <div class="stat-row ${defData.class}"><div class="stat-label">Defensa</div><div class="stat-val">${defData.val}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(defData.val/barMax)*100}%; background: ${getBarColor(defData.val, defData.class)};"></div></div></div>
            <div class="stat-row ${spaData.class}"><div class="stat-label">Atq. Esp</div><div class="stat-val">${spaData.val}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(spaData.val/barMax)*100}%; background: ${getBarColor(spaData.val, spaData.class)};"></div></div></div>
            <div class="stat-row ${spdData.class}"><div class="stat-label">Def. Esp</div><div class="stat-val">${spdData.val}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(spdData.val/barMax)*100}%; background: ${getBarColor(spdData.val, spdData.class)};"></div></div></div>
            <div class="stat-row ${speData.class}"><div class="stat-label">Velocidad</div><div class="stat-val">${speData.val}</div><div class="stat-bar-container"><div class="stat-bar" style="width: ${(speData.val/barMax)*100}%; background: ${getBarColor(speData.val, speData.class)};"></div></div></div>
        </div>
    `;
}

// --- EQUIPOS ---

async function cargarEquipos() {
    try {
        const res = await fetch(`${API_URL}/equipos`);
        const equipos = await res.json();
        const list = document.getElementById('equipos-list');
        list.innerHTML = '';

        equipos.forEach(eq => {
            list.innerHTML += `
                <div class="card">
                    <h3>${eq.nombreEquipo}</h3>
                    <p>Entrenador: ${eq.nombreEntrenador}</p>
                    <p>Victorias: ${eq.victoriasTorneo} | Derrotas: ${eq.derrotasTorneo}</p>
                    <p>Pokémon: ${eq.pokemons ? eq.pokemons.length : 0}/6</p>
                    <button class="btn-primary mt-20" onclick="editarEquipo(${eq.idEquipo}, '${eq.nombreEquipo}')">Editar / Añadir Pokémon</button>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error cargando equipos:', error);
    }
}

async function guardarEquipo() {
    const nombre = document.getElementById('nombre-equipo').value;
    const entrenador = document.getElementById('nombre-entrenador').value;

    if (!nombre || !entrenador) return alert('Llene todos los campos');

    try {
        const res = await fetch(`${API_URL}/equipos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombreEquipo: nombre, nombreEntrenador: entrenador })
        });

        if (res.ok) {
            const nuevoEquipo = await res.json();
            alert('Equipo creado!');
            document.getElementById('equipo-actual-id').value = nuevoEquipo.idEquipo;
            document.getElementById('pokemon-form').style.display = 'block';
            document.getElementById('btn-ia-coach').style.display = 'block';
        }
    } catch (error) {
        console.error('Error guardando equipo:', error);
    }
}

function editarEquipo(id, nombre) {
    document.getElementById('equipo-actual-id').value = id;
    document.getElementById('pokemon-form').style.display = 'block';
    document.getElementById('btn-ia-coach').style.display = 'block';
    document.getElementById('nombre-equipo').value = nombre;
    cargarPokemonDelEquipo(id);
    showSection('builder');
}

// --- POKEMON ---

function setupEvSliders() {
    const sliders = document.querySelectorAll('.ev-slider');
    sliders.forEach(slider => {
        slider.addEventListener('input', updateEvTotal);
    });
}

function updateEvTotal() {
    let total = 0;
    const sliders = document.querySelectorAll('.ev-slider');
    sliders.forEach(slider => {
        const val = parseInt(slider.value);
        document.getElementById(`val-${slider.id.split('-')[1]}`).innerText = val;
        total += val;
    });

    const totalEl = document.getElementById('ev-total');
    totalEl.innerText = total;

    if (total > 510) {
        totalEl.style.color = 'var(--danger)';
    } else {
        totalEl.style.color = 'var(--primary)';
    }

    if (currentBaseStats) {
        renderizarBaseStats(currentBaseStats, document.getElementById('poke-especie').value);
    }
}

async function añadirPokemon() {
    const idEquipo = document.getElementById('equipo-actual-id').value;
    const especie = document.getElementById('poke-especie').value;
    const nivel = parseInt(document.getElementById('poke-nivel').value) || 50;
    
    if (!idEquipo) return alert('Primero guarda o selecciona un equipo.');
    if (!especie || !currentBaseStats) return alert('La especie no es válida.');

    const pokemon = {
        idEquipo: parseInt(idEquipo),
        especie: especie,
        nivel: nivel,
        objeto: document.getElementById('poke-objeto').value,
        naturaleza: document.getElementById('poke-naturaleza').value,
        habilidad: document.getElementById('poke-habilidad').value,
        movimiento1: document.getElementById('poke-mov1').value,
        movimiento2: document.getElementById('poke-mov2').value,
        movimiento3: document.getElementById('poke-mov3').value,
        movimiento4: document.getElementById('poke-mov4').value,
        evHP: parseInt(document.getElementById('ev-hp').value),
        evAtaque: parseInt(document.getElementById('ev-ataque').value),
        evDefensa: parseInt(document.getElementById('ev-defensa').value),
        evAtqEspecial: parseInt(document.getElementById('ev-atqesp').value),
        evDefEspecial: parseInt(document.getElementById('ev-defesp').value),
        evVelocidad: parseInt(document.getElementById('ev-velocidad').value)
    };

    try {
        const res = await fetch(`${API_URL}/pokemon`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pokemon)
        });

        if (!res.ok) {
            const err = await res.json();
            document.getElementById('error-msg').innerText = err.mensaje || 'Error al guardar';
        } else {
            document.getElementById('error-msg').innerText = '';
            alert('Pokémon añadido al equipo!');
            cargarPokemonDelEquipo(idEquipo);
        }
    } catch (error) {
        console.error('Error añadiendo pokemon:', error);
    }
}

async function cargarPokemonDelEquipo(idEquipo) {
    try {
        const res = await fetch(`${API_URL}/equipos/${idEquipo}`);
        const equipo = await res.json();
        
        const list = document.getElementById('team-preview-list');
        list.innerHTML = '';

        if (equipo.pokemons) {
            equipo.pokemons.forEach(p => {
                const moves = [p.movimiento1, p.movimiento2, p.movimiento3, p.movimiento4].filter(m => m).join(' / ');
                list.innerHTML += `
                    <div class="poke-tag">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <img src="${obtenerImagenPokemon(p.especie)}" onerror="this.onerror=null; this.src='${obtenerImagenFallback(p.especie)}';" alt="${p.especie}" style="height: 40px; object-fit: contain;">
                            <div>
                                <strong>${p.especie}</strong> (Nv. ${p.nivel || 50})
                                <span>Hab: ${p.habilidad || '-'} | Obj: ${p.objeto || '-'} | Nat: ${p.naturaleza || '-'}</span>
                                <div style="font-size: 0.8rem; margin-top: 5px; color: var(--text-light)">Ataques: ${moves || '-'}</div>
                            </div>
                        </div>
                    </div>
                `;
            });
        }
    } catch (error) {
        console.error('Error cargando preview:', error);
    }
}

// --- COACH IA ---

async function consultarCoachIA() {
    const idEquipo = document.getElementById('equipo-actual-id').value;
    if (!idEquipo) return;

    document.getElementById('ia-response').classList.remove('hidden');
    document.getElementById('ia-response').innerText = '🤖 Pensando...';

    try {
        const res = await fetch(`${API_URL}/ia/coach`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idEquipo: parseInt(idEquipo) })
        });
        
        const data = await res.json();
        document.getElementById('ia-response').innerText = `🤖 Coach: ${data.consejo}`;
    } catch (error) {
        document.getElementById('ia-response').innerText = '🤖 Error de conexión con el Coach IA.';
    }
}

// --- TOP 3 ---

async function cargarTop10() {
    try {
        const res = await fetch(`${API_URL}/equipos/top10`);
        const top10 = await res.json();
        
        const podium = document.getElementById('podium');
        podium.innerHTML = '';

        if(top10.length === 0) {
            podium.innerHTML = '<p>No hay equipos aún.</p>';
            return;
        }

        top10.forEach((eq, index) => {
            const rank = index + 1;
            let pokemonsHtml = '<div class="top-team-pokemons">';
            
            if (eq.pokemons && eq.pokemons.length > 0) {
                eq.pokemons.forEach(p => {
                    pokemonsHtml += `
                        <div class="top-poke-card">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 0.5rem;">
                                <img src="${obtenerImagenPokemon(p.especie)}" onerror="this.onerror=null; this.src='${obtenerImagenFallback(p.especie)}';" alt="${p.especie}" style="height: 50px; object-fit: contain;">
                                <strong>${p.especie}</strong>
                            </div>
                            <div class="poke-details">
                                Nivel: ${p.nivel || 50}<br>
                                Objeto: ${p.objeto}<br>
                                Habilidad: ${p.habilidad || 'N/A'}<br>
                                Nat: ${p.naturaleza}
                            </div>
                            <div class="poke-moves">
                                ${[p.movimiento1, p.movimiento2, p.movimiento3, p.movimiento4].filter(m => m).join(' / ') || 'Sin movimientos'}
                            </div>
                        </div>
                    `;
                });
            }
            pokemonsHtml += '</div>';

            podium.innerHTML += `
                <div class="top-team-card">
                    <div class="top-team-header">
                        <div>
                            <h3>#${rank} ${eq.nombreEquipo}</h3>
                            <div class="wins">${eq.victoriasTorneo} W - ${eq.nombreEntrenador}</div>
                        </div>
                        <button class="btn-success" onclick="copiarEquipo(${eq.idEquipo})">📋 Copiar a Mis Equipos</button>
                    </div>
                    ${pokemonsHtml}
                </div>
            `;
        });

    } catch (error) {
        console.error('Error cargando top10:', error);
    }
}

async function copiarEquipo(idEquipo) {
    try {
        const res = await fetch(`${API_URL}/equipos/${idEquipo}/copiar`, {
            method: 'POST'
        });

        if (res.ok) {
            alert('¡Equipo copiado con éxito! Ahora puedes encontrarlo y editarlo en tu Dashboard.');
            showSection('dashboard');
        } else {
            alert('Error al copiar el equipo.');
        }
    } catch (error) {
        console.error('Error al copiar:', error);
        alert('Error de conexión al copiar.');
    }
}
