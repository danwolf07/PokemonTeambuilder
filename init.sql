SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS PokemonTeamBuilder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE PokemonTeamBuilder;

CREATE TABLE Equipos (
    IdEquipo INT AUTO_INCREMENT PRIMARY KEY,
    NombreEquipo VARCHAR(100) NOT NULL,
    NombreEntrenador VARCHAR(100) NOT NULL,
    VictoriasTorneo INT DEFAULT 0,
    DerrotasTorneo INT DEFAULT 0,
    EsOficial BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Pokemons_Asignados (
    IdRegistro INT AUTO_INCREMENT PRIMARY KEY,
    IdEquipo INT NOT NULL,
    Especie VARCHAR(50) NOT NULL,
    Nivel INT DEFAULT 50,
    Objeto VARCHAR(50),
    Naturaleza VARCHAR(50),
    Habilidad VARCHAR(50),
    EvHP INT DEFAULT 0,
    EvAtaque INT DEFAULT 0,
    EvDefensa INT DEFAULT 0,
    EvAtqEspecial INT DEFAULT 0,
    EvDefEspecial INT DEFAULT 0,
    EvVelocidad INT DEFAULT 0,
    Movimiento1 VARCHAR(50),
    Movimiento2 VARCHAR(50),
    Movimiento3 VARCHAR(50),
    Movimiento4 VARCHAR(50),
    FOREIGN KEY (IdEquipo) REFERENCES Equipos(IdEquipo) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- T1
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Calyrex-S + Zamazenta (El Tier 0 Actual)', 'TopPlayer1', 1000, TRUE);
SET @id1 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id1, 'Calyrex-S', 'Vidasfera', 'As Equino', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Astros de Poder', 'Psicocarga', 'Brillo Mágico', 'Protección'),
(@id1, 'Zamazenta-C', 'Escudo Oxidado', 'Escudo Recio', 'Agitada', 252, 0, 84, 0, 0, 172, 'Embate Piedra', 'Plancha Corporal', 'Defensa Férrea', 'Protección'),
(@id1, 'Chien-Pao', 'Banda Aguante', 'Espada Debilitante', 'Alegre', 0, 252, 0, 0, 0, 252, 'Carámbano', 'Golpe Bajo', 'Ruina', 'Protección'),
(@id1, 'Rillaboom', 'Chaleco Asalto', 'Herbogénesis', 'Firmeza', 252, 252, 0, 0, 0, 0, 'Fitoimpulso', 'Mazo', 'Sorpresa', 'Fuerza Equina'),
(@id1, 'Urshifu-R', 'Pañuelo Elección', 'Puño Invisible', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Azote Torrencial', 'A Bocajarro', 'Ida y Vuelta', 'Acua Jet'),
(@id1, 'Incineroar', 'Baya Zidra', 'Intimidación', 'Cauta', 252, 0, 100, 0, 156, 0, 'Sorpresa', 'Última Palabra', 'Envite Ígneo', 'Desarme');

-- T2
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Koraidon Sun Hyper-Offense', 'TopPlayer2', 950, TRUE);
SET @id2 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id2, 'Koraidon', 'Pañuelo Elección', 'Latido Oricalco', 'Alegre', 0, 252, 0, 0, 0, 252, 'Nitrochoque', 'Envite Ígneo', 'Ida y Vuelta', 'Garra Dragón'),
(@id2, 'Electrofurioso', 'Restos', 'Paleosíntesis', 'Modesta', 244, 0, 156, 100, 0, 0, 'Relámpago Súbito', 'Pulso Dragón', 'Paz Mental', 'Protección'),
(@id2, 'Flamafuria', 'Capa Furtiva', 'Paleosíntesis', 'Firmeza', 252, 156, 0, 0, 0, 0, 'Incendio Calorífico', 'Rugido', 'Vastaguardia', 'Nitrocarga'),
(@id2, 'Flutter Mane', 'Energía Potenciadora', 'Paleosíntesis', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Brillo Mágico', 'Bola Sombra', 'Viento Hielo', 'Protección'),
(@id2, 'Tornadus', 'Capa Furtiva', 'Bromista', 'Miedosa', 252, 0, 0, 0, 0, 252, 'Viento Afín', 'Vendaval', 'Mofa', 'Día Soleado'),
(@id2, 'Chi-Yu', 'Gafas Elección', 'Abalorio Debilitante', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Sofoco', 'Onda Ígnea', 'Pulso Umbrío', 'Psíquico');

-- T3
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Miraidon Future Speed', 'TopPlayer3', 900, TRUE);
SET @id3 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id3, 'Miraidon', 'Gafas Elección', 'Motor Hadrónico', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Electroderrape', 'Voltiocambio', 'Dracoaliento', 'Brillo Mágico'),
(@id3, 'Iron Hands', 'Chaleco Asalto', 'Carga Cuark', 'Firmeza', 0, 252, 0, 0, 252, 0, 'Sorpresa', 'Puño Drenaje', 'Voltio Cruel', 'Puño Hielo'),
(@id3, 'Iron Bundle', 'Energía Potenciadora', 'Carga Cuark', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Liofilización', 'Hidrobomba', 'Viento Hielo', 'Protección'),
(@id3, 'Whimsicott', 'Banda Aguante', 'Bromista', 'Miedosa', 252, 0, 0, 0, 0, 252, 'Viento Afín', 'Otra Vez', 'Fuerza Lunar', 'Refuerzo'),
(@id3, 'Urshifu-S', 'Cinta Elección', 'Puño Invisible', 'Alegre', 0, 252, 0, 0, 0, 252, 'Azote Sombrío', 'A Bocajarro', 'Golpe Bajo', 'Ida y Vuelta'),
(@id3, 'Farigiraf', 'Hierba Mental', 'Regia Presencia', 'Modesta', 252, 0, 0, 252, 0, 0, 'Psicocarga', 'Vozarrón', 'Espacio Raro', 'Refuerzo');

-- T4
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Terapagos Stall & Setup', 'TopPlayer4', 850, TRUE);
SET @id4 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id4, 'Terapagos', 'Restos', 'Teraformación Cero', 'Modesta', 252, 0, 0, 252, 0, 0, 'Teraclúster', 'Paz Mental', 'Rayo Meteórico', 'Protección'),
(@id4, 'Incineroar', 'Baya Pasio', 'Intimidación', 'Cauta', 252, 0, 0, 0, 156, 0, 'Sorpresa', 'Última Palabra', 'Envite Ígneo', 'Desarme'),
(@id4, 'Sinistcha', 'Baya Rimoya', 'Hospitalidad', 'Osada', 252, 0, 252, 0, 0, 0, 'Matcha Gotcha', 'Polvo Ira', 'Espacio Raro', 'Protección'),
(@id4, 'Grimmsnarl', 'Refleluz', 'Bromista', 'Cauta', 252, 0, 0, 0, 156, 0, 'Reflejo', 'Pantalla Luz', 'Choque de Almas', 'Onda Trueno'),
(@id4, 'Ogerpon-Hearthflame', 'Máscara Horno', 'Emisario', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Garrote Liana', 'Fitoimpulso', 'Seguimiento', 'Barrera Espino'),
(@id4, 'Landorus-I', 'Vidasfera', 'Potencia Bruta', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Tierra Viva', 'Bomba Lodo', 'Tormenta Arena', 'Protección');

-- T5
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Calyrex-I Hard Trick Room', 'TopPlayer5', 800, TRUE);
SET @id5 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id5, 'Calyrex-I', 'Seguro Debilidad', 'As Equino', 'Firmeza', 252, 252, 0, 0, 0, 0, 'Lanza Glaciar', 'Fuerza Equina', 'Espacio Raro', 'Protección'),
(@id5, 'Porygon2', 'Mineral Evolutivo', 'Descarga', 'Osada', 252, 0, 252, 0, 0, 0, 'Espacio Raro', 'Recuperación', 'Rayo Hielo', 'Triataque'),
(@id5, 'Amoonguss', 'Baya Cidra', 'Regeneración', 'Grosera', 252, 0, 0, 0, 252, 0, 'Espora', 'Polvo Ira', 'Polen Auxiliar', 'Niebla Clara'),
(@id5, 'Ursaluna BM', 'Vidasfera', 'Ojo Mental', 'Modesta', 252, 0, 0, 252, 0, 0, 'Estruendo Sanguíneo', 'Tierra Viva', 'Vacío Onda', 'Protección'),
(@id5, 'Torkoal', 'Carbón', 'Sequía', 'Mansa', 252, 0, 0, 252, 0, 0, 'Estallido', 'Onda Ígnea', 'Tierra Viva', 'Protección'),
(@id5, 'Indeedee-F', 'Semilla Psíquica', 'Psicogénesis', 'Osada', 252, 0, 252, 0, 0, 0, 'Señuelo', 'Refuerzo', 'Psicocarga', 'Protección');

-- T6
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Kyogre Rain Balance', 'TopPlayer6', 750, TRUE);
SET @id6 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id6, 'Kyogre', 'Gafas Elección', 'Llovizna', 'Modesta', 252, 0, 0, 252, 0, 0, 'Salpicar', 'Surf', 'Trueno', 'Rayo Hielo'),
(@id6, 'Archaludon', 'Chaleco Asalto', 'Firmeza', 'Modesta', 252, 0, 0, 252, 0, 0, 'Electrorrayo', 'Foco Resplandor', 'Cometa Draco', 'Pulso Umbrío'),
(@id6, 'Tornadus', 'Capa Furtiva', 'Bromista', 'Miedosa', 252, 0, 0, 0, 0, 252, 'Viento Afín', 'Vendaval', 'Mofa', 'Danza Lluvia'),
(@id6, 'Tsareena', 'Vidasfera', 'Regia Presencia', 'Firmeza', 252, 252, 0, 0, 0, 0, 'Fitoimpulso', 'Patada Salto Alta', 'Triple Axel', 'Protección'),
(@id6, 'Landorus-T', 'Pañuelo Elección', 'Intimidación', 'Alegre', 0, 252, 0, 0, 0, 252, 'Terremoto', 'Avalancha', 'Ida y Vuelta', 'Teraexplosión'),
(@id6, 'Amoonguss', 'Baya Cidra', 'Regeneración', 'Grosera', 252, 0, 252, 0, 0, 0, 'Espora', 'Polvo Ira', 'Polen Auxiliar', 'Protección');

-- T7
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Zacian + Urshifu Blitz', 'TopPlayer7', 700, TRUE);
SET @id7 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id7, 'Zacian-C', 'Espada Oxidada', 'Espada Indómita', 'Alegre', 0, 252, 0, 0, 0, 252, 'Tajo Supremo', 'Carantoña', 'A Bocajarro', 'Protección'),
(@id7, 'Urshifu-R', 'Banda Aguante', 'Puño Invisible', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Azote Torrencial', 'A Bocajarro', 'Acua Jet', 'Protección'),
(@id7, 'Rillaboom', 'Baya Zidra', 'Herbogénesis', 'Firmeza', 252, 156, 0, 0, 0, 0, 'Fitoimpulso', 'Sorpresa', 'Mazo', 'Danza Espada'),
(@id7, 'Thundurus', 'Baya Zidra', 'Bromista', 'Miedosa', 252, 0, 0, 0, 0, 252, 'Onda Trueno', 'Eerie Impulse', 'Rayo', 'Mofa'),
(@id7, 'Chi-Yu', 'Banda Aguante', 'Abalorio Debilitante', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Onda Ígnea', 'Pulso Umbrío', 'Mofa', 'Protección'),
(@id7, 'Gholdengo', 'Gafas Elección', 'Cuerpo Áureo', 'Modesta', 0, 0, 0, 252, 0, 252, 'Fiebre Dorada', 'Bola Sombra', 'Brillo Mágico', 'Truco');

-- T8
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Lunala Psychic Spam', 'TopPlayer8', 650, TRUE);
SET @id8 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id8, 'Lunala', 'Hierba Mental', 'Guardia Espectro', 'Modesta', 252, 0, 0, 252, 0, 0, 'Rayo Umbrío', 'Psíquico', 'Paz Mental', 'Protección'),
(@id8, 'Indeedee-F', 'Semilla Psíquica', 'Psicogénesis', 'Osada', 252, 0, 252, 0, 0, 0, 'Señuelo', 'Refuerzo', 'Psicocarga', 'Intercambio'),
(@id8, 'Kingambit', 'Gafas de Sol', 'General Supremo', 'Firmeza', 252, 252, 0, 0, 0, 0, 'Golpe Bajo', 'Genufendiente', 'Cabeza de Hierro', 'Protección'),
(@id8, 'Iron Valiant', 'Banda Aguante', 'Carga Cuark', 'Alegre', 0, 252, 0, 0, 0, 252, 'A Bocajarro', 'Brillo Mágico', 'Desarme', 'Amago'),
(@id8, 'Sneasler', 'Hierba Blanca', 'Liviano', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Garra Nociva', 'A Bocajarro', 'Amago', 'Protección'),
(@id8, 'Incineroar', 'Baya Cidra', 'Intimidación', 'Cauta', 252, 0, 0, 0, 252, 0, 'Sorpresa', 'Última Palabra', 'Envite Ígneo', 'Desarme');

-- T9
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Groudon Victory Offense', 'TopPlayer9', 600, TRUE);
SET @id9 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id9, 'Groudon', 'Vidasfera', 'Sequía', 'Firmeza', 252, 252, 0, 0, 0, 0, 'Filo del Abismo', 'Puño Fuego', 'Avalancha', 'Protección'),
(@id9, 'Lilligant-H', 'Banda Aguante', 'Clorofila', 'Alegre', 0, 252, 0, 0, 0, 252, 'Danza Victoria', 'Patada Salto Alta', 'Hoja Aguda', 'Somnífero'),
(@id9, 'Flutter Mane', 'Gafas Elección', 'Paleosíntesis', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Brillo Mágico', 'Bola Sombra', 'Fuerza Lunar', 'Energibola'),
(@id9, 'Raging Bolt', 'Restos', 'Paleosíntesis', 'Modesta', 252, 0, 156, 0, 0, 0, 'Relámpago Súbito', 'Pulso Dragón', 'Trueno', 'Meteorobola'),
(@id9, 'Gouging Fire', 'Restos', 'Paleosíntesis', 'Agitada', 252, 0, 252, 0, 0, 0, 'Incendio Calorífico', 'Rugido', 'Vastaguardia', 'Nitrocarga'),
(@id9, 'Ogerpon-Wellspring', 'Máscara Fuente', 'Emisario', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Garrote Liana', 'Fitoimpulso', 'Seguimiento', 'Barrera Espino');

-- T10
INSERT INTO Equipos (NombreEquipo, NombreEntrenador, VictoriasTorneo, EsOficial) VALUES ('Palkia-Origin Rain Room', 'TopPlayer10', 550, TRUE);
SET @id10 = LAST_INSERT_ID();
INSERT INTO Pokemons_Asignados (IdEquipo, Especie, Objeto, Habilidad, Naturaleza, EvHP, EvAtaque, EvDefensa, EvAtqEspecial, EvDefEspecial, EvVelocidad, Movimiento1, Movimiento2, Movimiento3, Movimiento4) VALUES
(@id10, 'Palkia-O', 'Lustresfera Grande', 'Presión', 'Miedosa', 0, 0, 0, 252, 0, 252, 'Corte Vacío', 'Hidrobomba', 'Trueno', 'Protección'),
(@id10, 'Urshifu-R', 'Pañuelo Elección', 'Puño Invisible', 'Firmeza', 0, 252, 0, 0, 0, 252, 'Azote Torrencial', 'A Bocajarro', 'Ida y Vuelta', 'Acua Jet'),
(@id10, 'Farigiraf', 'Hierba Mental', 'Regia Presencia', 'Modesta', 252, 0, 252, 0, 0, 0, 'Psicocarga', 'Vozarrón', 'Espacio Raro', 'Refuerzo'),
(@id10, 'Amoonguss', 'Baya Cidra', 'Regeneración', 'Grosera', 252, 0, 252, 0, 0, 0, 'Espora', 'Polvo Ira', 'Polen Auxiliar', 'Niebla Clara'),
(@id10, 'Archaludon', 'Chaleco Asalto', 'Firmeza', 'Modesta', 252, 0, 0, 252, 0, 0, 'Electrorrayo', 'Foco Resplandor', 'Cometa Draco', 'Pulso Umbrío'),
(@id10, 'Incineroar', 'Baya Zidra', 'Intimidación', 'Cauta', 252, 0, 0, 0, 252, 0, 'Sorpresa', 'Última Palabra', 'Envite Ígneo', 'Desarme');
