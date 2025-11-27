// RI1 - Comparação de Vingadores

// Criando objetos dos personagens
const ironMan = {
    nome: "Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura Mark 50",
    armaSecundaria: "Repulsores",
    velocidade: 90,
    forca: 85,
    resistencia: 80,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const capitaoAmerica = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo de Vibranium",
    armaSecundaria: "Combate corpo a corpo",
    velocidade: 75,
    forca: 80,
    resistencia: 90,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const thor = {
    nome: "Thor Odinson",
    codinome: "Thor",
    armaPrincipal: "Mjolnir",
    armaSecundaria: "Relâmpagos",
    velocidade: 85,
    forca: 100,
    resistencia: 95,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const hulk = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Força bruta",
    armaSecundaria: "Resistência",
    velocidade: 70,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const viuvaNegra = {
    nome: "Natasha Romanoff",
    codinome: "Viúva Negra",
    armaPrincipal: "Artes marciais",
    armaSecundaria: "Pistolas",
    velocidade: 85,
    forca: 60,
    resistencia: 75,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const gaviao = {
    nome: "Clint Barton",
    codinome: "Gavião Arqueiro",
    armaPrincipal: "Arco e flechas",
    armaSecundaria: "Precisão",
    velocidade: 80,
    forca: 65,
    resistencia: 70,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const homemAranha = {
    nome: "Peter Parker",
    codinome: "Homem-Aranha",
    armaPrincipal: "Teias",
    armaSecundaria: "Sentido aranha",
    velocidade: 90,
    forca: 75,
    resistencia: 80,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

const thanos = {
    nome: "Thanos",
    codinome: "Titã Louco",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: "Força titânica",
    velocidade: 80,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return `Nome do personagem: ${this.nome}\n` +
            `Codinome do personagem: ${this.codinome}\n` +
            `Arma principal: ${this.armaPrincipal}\n` +
            `Arma secundaria: ${this.armaSecundaria}\n` +
            `Nivel de força: ${this.forca}\n` +
            `Nivel de velocidade: ${this.velocidade}\n` +
            `Nivel de resistência: ${this.resistencia}`;
    }
};

// Array com todos os personagens
const personagens = [ironMan, capitaoAmerica, thor, hulk, viuvaNegra, gaviao, homemAranha, thanos];

// Função para comparar personagens
function compararPersonagens(personagens) {
    console.log("=== COMPARAÇÃO DE PERSONAGENS ===\n");

    for (let i = 0; i < personagens.length; i++) {
        for (let j = i + 1; j < personagens.length; j++) {
            const p1 = personagens[i];
            const p2 = personagens[j];

            console.log(`\n--- ${p1.codinome} vs ${p2.codinome} ---\n`);
            console.log(p1.descricao());
            console.log("\nVS\n");
            console.log(p2.descricao());
            console.log("\n--- RESULTADO ---");

            // Comparação de velocidade
            if (p1.velocidade > p2.velocidade) {
                console.log(`Velocidade: ${p1.codinome} VENCE (${p1.velocidade} vs ${p2.velocidade})`);
            } else if (p2.velocidade > p1.velocidade) {
                console.log(`Velocidade: ${p2.codinome} VENCE (${p2.velocidade} vs ${p1.velocidade})`);
            } else {
                console.log(`Velocidade: EMPATE (${p1.velocidade})`);
            }

            // Comparação de força
            if (p1.forca > p2.forca) {
                console.log(`Força: ${p1.codinome} VENCE (${p1.forca} vs ${p2.forca})`);
            } else if (p2.forca > p1.forca) {
                console.log(`Força: ${p2.codinome} VENCE (${p2.forca} vs ${p1.forca})`);
            } else {
                console.log(`Força: EMPATE (${p1.forca})`);
            }

            // Comparação de resistência
            if (p1.resistencia > p2.resistencia) {
                console.log(`Resistência: ${p1.codinome} VENCE (${p1.resistencia} vs ${p2.resistencia})`);
            } else if (p2.resistencia > p1.resistencia) {
                console.log(`Resistência: ${p2.codinome} VENCE (${p2.resistencia} vs ${p1.resistencia})`);
            } else {
                console.log(`Resistência: EMPATE (${p1.resistencia})`);
            }

            console.log("\n" + "=".repeat(50));
        }
    }
}

// Executar comparações
compararPersonagens(personagens);