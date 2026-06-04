// ====================
// Part 1: Humble Beginnings
// ====================

const adventurer = {
  name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],

  companion: {
    name: "Leo",
    type: "Cat",

    companion: {
      name: "Frank",
      type: "Flea",
      belongings: ["small hat", "sunglasses"]
    }
  },

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
};

// Loop through inventory
for (const item of adventurer.inventory) {
  console.log(item);
}

adventurer.roll();

// ====================
// Part 2: Character Class
// ====================

class Character {
  static MAX_HEALTH = 100;

  constructor(name) {
    this.name = name;
    this.health = Character.MAX_HEALTH;
    this.inventory = [];
  }

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
}

const robinCharacter = new Character("Robin");

robinCharacter.inventory = ["sword", "potion", "artifact"];

robinCharacter.companion = new Character("Leo");
robinCharacter.companion.type = "Cat";

robinCharacter.companion.companion = new Character("Frank");
robinCharacter.companion.companion.type = "Flea";

robinCharacter.companion.companion.inventory = [
  "small hat",
  "sunglasses"
];

// ====================
// Part 3: Adventurer & Companion Classes
// ====================

class Adventurer extends Character {
  static ROLES = [
    "Fighter",
    "Healer",
    "Wizard",
    "Ranger"
  ];

  constructor(name, role) {
    super(name);

    if (!Adventurer.ROLES.includes(role)) {
      throw new Error(`${role} is not a valid role.`);
    }

    this.role = role;
    this.gold = 50;
    this.inventory.push("bedroll");
  }

  scout() {
    console.log(`${this.name} is scouting ahead...`);
    return this.roll();
  }

  heal(target) {
    if (this.role !== "Healer") {
      console.log(`${this.name} cannot heal.`);
      return;
    }

    target.health += 10;

    if (target.health > Character.MAX_HEALTH) {
      target.health = Character.MAX_HEALTH;
    }

    console.log(`${this.name} healed ${target.name}.`);
  }

  duel(opponent) {
    console.log(
      `\n${this.name} and ${opponent.name} begin a duel!\n`
    );

    while (
      this.health > 50 &&
      opponent.health > 50
    ) {
      const myRoll = this.roll();
      const opponentRoll = opponent.roll();

      if (myRoll > opponentRoll) {
        opponent.health--;
      } else if (opponentRoll > myRoll) {
        this.health--;
      }

      console.log(
        `${this.name}: ${this.health} HP | ${opponent.name}: ${opponent.health} HP`
      );
    }

    const winner =
      this.health > 50 ? this.name : opponent.name;

    console.log(`Winner: ${winner}`);
  }
}

class Companion extends Character {
  constructor(name, type) {
    super(name);
    this.type = type;
  }

  assist() {
    console.log(
      `${this.name} the ${this.type} assists their adventurer.`
    );
  }
}

// ====================
// Part 4: Static Properties
// ====================

console.log(Character.MAX_HEALTH);
console.log(Adventurer.ROLES);

// ====================
// Part 5: Factory
// ====================

class AdventurerFactory {
  constructor(role) {
    this.role = role;
    this.adventurers = [];
  }

  generate(name) {
    const newAdventurer = new Adventurer(
      name,
      this.role
    );

    this.adventurers.push(newAdventurer);

    return newAdventurer;
  }

  findByIndex(index) {
    return this.adventurers[index];
  }

  findByName(name) {
    return this.adventurers.find(
      adventurer => adventurer.name === name
    );
  }
}

// ====================
// Part 6 & 7: Gameplay
// ====================

const fighterFactory =
  new AdventurerFactory("Fighter");

const healerFactory =
  new AdventurerFactory("Healer");

const robin = fighterFactory.generate("Robin");
const merlin = healerFactory.generate("Merlin");

robin.inventory.push(
  "sword",
  "shield",
  "artifact"
);

robin.companion = new Companion(
  "Leo",
  "Cat"
);

robin.companion.companion =
  new Companion(
    "Frank",
    "Flea"
  );

robin.companion.companion.inventory.push(
  "small hat",
  "sunglasses"
);

robin.scout();

robin.companion.assist();

merlin.heal(robin);

robin.duel(merlin);

// Additional Adventurers

const aragorn =
  fighterFactory.generate("Aragorn");

const gandalf =
  new Adventurer(
    "Gandalf",
    "Wizard"
  );

aragorn.scout();
gandalf.scout();

console.log(
  fighterFactory.findByName("Robin")
);

console.log(
  fighterFactory.findByIndex(1)
);