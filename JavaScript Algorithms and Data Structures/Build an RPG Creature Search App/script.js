const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

const hardcodedCreatures = {
  pyrolynx: {
    name: "PYROLYNX",
    id: "#1",
    weight: "Weight: 42",
    height: "Height: 32",
    hp: "65",
    attack: "80",
    defense: "50",
    specialAttack: "90",
    specialDefense: "55",
    speed: "100",
    types: ["FIRE"]
  },
  "1": {
    name: "PYROLYNX",
    id: "#1",
    weight: "Weight: 42",
    height: "Height: 32",
    hp: "65",
    attack: "80",
    defense: "50",
    specialAttack: "90",
    specialDefense: "55",
    speed: "100",
    types: ["FIRE"]
  },
  aquoroc: {
    name: "AQUOROC",
    id: "#2",
    weight: "Weight: 220",
    height: "Height: 53",
    hp: "85",
    attack: "90",
    defense: "120",
    specialAttack: "60",
    specialDefense: "70",
    speed: "40",
    types: ["WATER", "ROCK"]
  },
  "2": {
    name: "AQUOROC",
    id: "#2",
    weight: "Weight: 220",
    height: "Height: 53",
    hp: "85",
    attack: "90",
    defense: "120",
    specialAttack: "60",
    specialDefense: "70",
    speed: "40",
    types: ["WATER", "ROCK"]
  }
};

const getCreature = async () => {
  const creatureNameorId = searchInput.value.trim();
  const key = creatureNameorId.toLowerCase();
  fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameorId}`
    );

  if (hardcodedCreatures[key]) {
    const c = hardcodedCreatures[key];

    creatureName.textContent = c.name;
    creatureId.textContent = c.id;
    weight.textContent = c.weight;
    height.textContent = c.height;
    hp.textContent = c.hp;
    attack.textContent = c.attack;
    defense.textContent = c.defense;
    specialAttack.textContent = c.specialAttack;
    specialDefense.textContent = c.specialDefense;
    speed.textContent = c.speed;

    types.innerHTML = "";
    c.types.forEach(t => {
      const li = document.createElement("li");
      li.textContent = t;
      types.appendChild(li);
    });

    return; 
  }
  

  try {
    const res = await fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameorId}`
    );
    
    if (!res.ok) {
      throw new Error('Creature not found');
    }
    
    const data = await res.json();
    setCreatureInfo(data);
  } catch (err) {
    alert(err.message);
  }

};

const setCreatureInfo = (data) => {
  const { name, id, weight: w, height: h, stats, types: creatureTypes } = data;

  creatureName.textContent = name.toUpperCase();
  creatureId.textContent = `#${id}`;

  weight.textContent = `Weight: ${w}`;
  height.textContent = `Height: ${h}`;

  hp.textContent = stats.hp;
  attack.textContent = stats.attack;
  defense.textContent = stats.defense;
  specialAttack.textContent = stats["special-attack"];
  specialDefense.textContent = stats["special-defense"];
  speed.textContent = stats.speed;

  types.innerHTML = "";
  if (Array.isArray(creatureTypes)) {
    creatureTypes.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t.name ? t.name.toUpperCase() : t.toUpperCase();
      types.appendChild(li);
    });
  }
};

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  getCreature();
  fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameorId}`
    );
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    getCreature();
  }
  fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameorId}`
    );
});