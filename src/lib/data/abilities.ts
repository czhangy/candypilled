import { AbilityData } from '@/lib/static/types';

export const ABILITIES: Record<string, AbilityData> = {
    stench: {
        slug: 'stench',
        name: 'Stench',
        id: 1,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Helps repel wild POKéMON.',
            },
            {
                fromGeneration: 4,
                effect: 'The stench helps keep wild Pokémon away.',
            },
            {
                fromGeneration: 5,
                effect: 'The stench may cause the target to flinch.',
            },
            {
                fromGeneration: 6,
                effect: 'The stench may cause the target to flinch.',
            },
            {
                fromGeneration: 7,
                effect: 'By releasing stench when attacking, this Pokémon may cause the target to flinch.',
            },
            {
                fromGeneration: 8,
                effect: 'By releasing stench when attacking, this Pokémon may cause the target to flinch.',
            },
            {
                fromGeneration: 9,
                effect: 'By releasing a stench when attacking, the Pokémon may cause the target to flinch.',
            },
        ],
    },
    drizzle: {
        slug: 'drizzle',
        name: 'Drizzle',
        id: 2,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Summons rain in battle.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon makes it rain if it appears in battle.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon makes it rain if it appears in battle.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon makes it rain when it enters a battle.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon makes it rain when it enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon makes it rain when it enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon makes it rain when it enters a battle.',
            },
        ],
    },
    'speed-boost': {
        slug: 'speed-boost',
        name: 'Speed Boost',
        id: 3,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Gradually boosts SPEED.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon’s Speed stat is gradually boosted.',
            },
            {
                fromGeneration: 5,
                effect: 'Its Speed stat is gradually boosted.',
            },
            {
                fromGeneration: 6,
                effect: 'Its Speed stat is gradually boosted.',
            },
            {
                fromGeneration: 7,
                effect: 'Its Speed stat is boosted every turn.',
            },
            {
                fromGeneration: 8,
                effect: 'Its Speed stat is boosted every turn.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's Speed stat is boosted every turn.",
            },
        ],
    },
    'battle-armor': {
        slug: 'battle-armor',
        name: 'Battle Armor',
        id: 4,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Blocks critical hits.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon is protected against critical hits.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon is protected against critical hits.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 7,
                effect: 'Hard armor protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 8,
                effect: 'Hard armor protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 9,
                effect: 'Hard armor protects the Pokémon from critical hits.',
            },
        ],
    },
    sturdy: {
        slug: 'sturdy',
        name: 'Sturdy',
        id: 5,
        introducedInGeneration: 3,
        isDangerous: true,
        dangerousFromGeneration: 5,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Negates 1-hit KO attacks.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon is protected against 1-hit KO attacks.',
            },
            {
                fromGeneration: 5,
                effect: 'It cannot be knocked out with one hit.',
            },
            {
                fromGeneration: 6,
                effect: 'It cannot be knocked out with one hit.',
            },
            {
                fromGeneration: 7,
                effect: 'It cannot be knocked out with one hit. One-hit KO moves cannot knock it out, either.',
            },
            {
                fromGeneration: 8,
                effect: 'It cannot be knocked out with one hit. One-hit KO moves cannot knock it out, either.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon cannot be knocked out by a single hit as long as its HP is full. One-hit KO moves will also fail to knock it out.',
            },
        ],
    },
    damp: {
        slug: 'damp',
        name: 'Damp',
        id: 6,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents self-destruction.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents combatants from self destructing.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the use of self-destructing moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the use of self-destructing moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents the use of explosive moves such as Self-Destruct by dampening its surroundings.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents the use of explosive moves, such as Self-Destruct, by dampening its surroundings.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon dampens its surroundings, preventing all Pokémon from using explosive moves such as Self-Destruct.',
            },
        ],
    },
    limber: {
        slug: 'limber',
        name: 'Limber',
        id: 7,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents paralysis.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon is protected from paralysis.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon is protected from paralysis.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from paralysis.',
            },
            {
                fromGeneration: 7,
                effect: 'Its limber body protects the Pokémon from paralysis.',
            },
            {
                fromGeneration: 8,
                effect: 'Its limber body protects the Pokémon from paralysis.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's limber body prevents it from being paralyzed.",
            },
        ],
    },
    'sand-veil': {
        slug: 'sand-veil',
        name: 'Sand Veil',
        id: 8,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups evasion in a sandstorm.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the Pokémon’s evasion in a sandstorm.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the Pokémon’s evasion in a sandstorm.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s evasion in a sandstorm.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s evasion in a sandstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s evasiveness in a sandstorm.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's evasiveness in a sandstorm.",
            },
        ],
    },
    static: {
        slug: 'static',
        name: 'Static',
        id: 9,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Paralyzes on contact.',
            },
            {
                fromGeneration: 4,
                effect: 'Contact with the Pokémon may cause paralysis.',
            },
            {
                fromGeneration: 5,
                effect: 'Contact with the Pokémon may cause paralysis.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon may cause paralysis.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is charged with static electricity, so contact with it may cause paralysis.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is charged with static electricity, so contact with it may cause paralysis.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is charged with static electricity and may paralyze attackers that make direct contact with it.',
            },
        ],
    },
    'volt-absorb': {
        slug: 'volt-absorb',
        name: 'Volt Absorb',
        id: 10,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Turns electricity into HP.',
            },
            {
                fromGeneration: 4,
                effect: 'Restores HP if hit by an Electric-type move.',
            },
            {
                fromGeneration: 5,
                effect: 'Restores HP if hit by an Electric-type move.',
            },
            {
                fromGeneration: 6,
                effect: 'Restores HP if hit by an Electric-type move.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores HP if hit by an Electric-type move, instead of taking damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores HP if hit by an Electric-type move instead of taking damage.',
            },
            {
                fromGeneration: 9,
                effect: 'If hit by an Electric-type move, the Pokémon has its HP restored instead of taking damage.',
            },
        ],
    },
    'water-absorb': {
        slug: 'water-absorb',
        name: 'Water Absorb',
        id: 11,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Changes water into HP.',
            },
            {
                fromGeneration: 4,
                effect: 'Restores HP if hit by a Water-type move.',
            },
            {
                fromGeneration: 5,
                effect: 'Restores HP if hit by a Water-type move.',
            },
            {
                fromGeneration: 6,
                effect: 'Restores HP if hit by a Water-type move.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores HP if hit by a Water-type move, instead of taking damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores HP if hit by a Water-type move instead of taking damage.',
            },
            {
                fromGeneration: 9,
                effect: 'If hit by a Water-type move, the Pokémon has its HP restored instead of taking damage.',
            },
        ],
    },
    oblivious: {
        slug: 'oblivious',
        name: 'Oblivious',
        id: 12,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents attraction.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from becoming infatuated.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents it from becoming infatuated.',
            },
            {
                fromGeneration: 6,
                effect: 'Keeps the Pokémon from being infatuated or falling for taunts.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is oblivious, and that keeps it from being infatuated or falling for taunts.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is oblivious, and that keeps it from being infatuated or falling for taunts.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is oblivious, keeping it from being infatuated, falling for taunts, or being affected by Intimidate.',
            },
        ],
    },
    'cloud-nine': {
        slug: 'cloud-nine',
        name: 'Cloud Nine',
        id: 13,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Negates weather effects.',
            },
            {
                fromGeneration: 4,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 5,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 6,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 7,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 8,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 9,
                effect: 'Eliminates the effects of weather.',
            },
        ],
    },
    'compound-eyes': {
        slug: 'compound-eyes',
        name: 'Compound Eyes',
        id: 14,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises accuracy.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon’s accuracy is boosted.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon’s accuracy is boosted.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s accuracy.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s compound eyes boost its accuracy.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s compound eyes boost its accuracy.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's compound eyes boost its accuracy.",
            },
        ],
    },
    insomnia: {
        slug: 'insomnia',
        name: 'Insomnia',
        id: 15,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents sleep.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is suffering from insomnia and cannot fall asleep.',
            },
            {
                fromGeneration: 8,
                effect: "The Pokémon's insomnia prevents it from falling asleep.",
            },
        ],
    },
    'color-change': {
        slug: 'color-change',
        name: 'Color Change',
        id: 16,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Changes type to foe’s move.',
            },
            {
                fromGeneration: 4,
                effect: 'Changes the Pokémon’s type to the foe’s move.',
            },
            {
                fromGeneration: 5,
                effect: 'Changes the Pokémon’s type to the foe’s move.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon’s type becomes the type of the move used on it.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s type becomes the type of the move used on it.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s type becomes the type of the move used on it.',
            },
        ],
    },
    immunity: {
        slug: 'immunity',
        name: 'Immunity',
        id: 17,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents poisoning.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from getting poisoned.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from getting poisoned.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from getting poisoned.',
            },
            {
                fromGeneration: 7,
                effect: 'The immune system of the Pokémon prevents it from getting poisoned.',
            },
            {
                fromGeneration: 8,
                effect: 'The immune system of the Pokémon prevents it from getting poisoned.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's immune system prevents it from being poisoned.",
            },
        ],
    },
    'flash-fire': {
        slug: 'flash-fire',
        name: 'Flash Fire',
        id: 18,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Powers up if hit by fire.',
            },
            {
                fromGeneration: 4,
                effect: 'Powers up Fire-type moves if hit by a fire move.',
            },
            {
                fromGeneration: 5,
                effect: 'It powers up Fire-type moves if it’s hit by one.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up the Pokémon’s Fire-type moves if it’s hit by one.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up the Pokémon’s Fire-type moves if it’s hit by one.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up the Pokémon’s Fire-type moves if it’s hit by one.',
            },
            {
                fromGeneration: 9,
                effect: 'If hit by a Fire-type move, the Pokémon absorbs the flames and uses them to power up its own Fire-type moves.',
            },
        ],
    },
    'shield-dust': {
        slug: 'shield-dust',
        name: 'Shield Dust',
        id: 19,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents added effects.',
            },
            {
                fromGeneration: 4,
                effect: 'Blocks the added effects of attacks taken.',
            },
            {
                fromGeneration: 5,
                effect: 'Blocks the added effects of attacks taken.',
            },
            {
                fromGeneration: 6,
                effect: 'Blocks the additional effects of attacks taken.',
            },
            {
                fromGeneration: 7,
                effect: 'This Pokémon’s dust blocks the additional effects of attacks taken.',
            },
            {
                fromGeneration: 8,
                effect: 'This Pokémon’s dust blocks the additional effects of attacks taken.',
            },
            {
                fromGeneration: 9,
                effect: 'Protective dust shields the Pokémon from the additional effects of moves.',
            },
        ],
    },
    'own-tempo': {
        slug: 'own-tempo',
        name: 'Own Tempo',
        id: 20,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents confusion.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from becoming confused.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from becoming confused.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from becoming confused.',
            },
            {
                fromGeneration: 7,
                effect: 'This Pokémon has its own tempo, and that prevents it from becoming confused.',
            },
            {
                fromGeneration: 8,
                effect: 'This Pokémon has its own tempo, and that prevents it from becoming confused.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon sticks to its own tempo, preventing it from becoming confused or being affected by Intimidate.',
            },
        ],
    },
    'suction-cups': {
        slug: 'suction-cups',
        name: 'Suction Cups',
        id: 21,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Firmly anchors the body.',
            },
            {
                fromGeneration: 4,
                effect: 'Negates moves that force switching out.',
            },
            {
                fromGeneration: 5,
                effect: 'Negates all moves that force switching out.',
            },
            {
                fromGeneration: 6,
                effect: 'Negates all moves and items that force switching out.',
            },
            {
                fromGeneration: 7,
                effect: 'This Pokémon uses suction cups to stay in one spot to negate all moves and items that force switching out.',
            },
            {
                fromGeneration: 8,
                effect: 'This Pokémon uses suction cups to stay in one spot to negate all moves and items that force switching out.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon uses suction cups to stay in one spot. This protects it from moves and items that would force it to switch out.',
            },
        ],
    },
    intimidate: {
        slug: 'intimidate',
        name: 'Intimidate',
        id: 22,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Lowers the foe’s ATTACK.',
            },
            {
                fromGeneration: 4,
                effect: 'Lowers the foe’s Attack stat.',
            },
            {
                fromGeneration: 5,
                effect: 'Lowers the foe’s Attack stat.',
            },
            {
                fromGeneration: 6,
                effect: 'Lowers the opposing Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon intimidates opposing Pokémon upon entering battle, lowering their Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon intimidates opposing Pokémon upon entering battle, lowering their Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon enters a battle, it intimidates opposing Pokémon and makes them cower, lowering their Attack stats.',
            },
        ],
    },
    'shadow-tag': {
        slug: 'shadow-tag',
        name: 'Shadow Tag',
        id: 23,
        introducedInGeneration: 3,
        isDangerous: true,
        dangerousFromGeneration: 1,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents the foe’s escape.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the foe from escaping.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the foe from escaping.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents opposing Pokémon from escaping.',
            },
            {
                fromGeneration: 7,
                effect: 'This Pokémon steps on the opposing Pokémon’s shadow to prevent it from escaping.',
            },
            {
                fromGeneration: 8,
                effect: 'This Pokémon steps on the opposing Pokémon’s shadow to prevent it from escaping.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon steps on the opposing Pokémon's shadows to prevent them from fleeing or switching out.",
            },
        ],
    },
    'rough-skin': {
        slug: 'rough-skin',
        name: 'Rough Skin',
        id: 24,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Hurts to touch.',
            },
            {
                fromGeneration: 4,
                effect: 'Inflicts damage to the foe on contact.',
            },
            {
                fromGeneration: 5,
                effect: 'Inflicts damage to the attacker on contact.',
            },
            {
                fromGeneration: 6,
                effect: 'Inflicts damage to the attacker on contact.',
            },
            {
                fromGeneration: 7,
                effect: 'This Pokémon inflicts damage with its rough skin to the attacker on contact.',
            },
            {
                fromGeneration: 8,
                effect: 'This Pokémon inflicts damage with its rough skin to the attacker on contact.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's rough skin damages attackers that make direct contact with it.",
            },
        ],
    },
    'wonder-guard': {
        slug: 'wonder-guard',
        name: 'Wonder Guard',
        id: 25,
        introducedInGeneration: 3,
        isDangerous: true,
        dangerousFromGeneration: 1,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: '“Super effective” hits.',
            },
            {
                fromGeneration: 4,
                effect: 'Only supereffective moves will hit.',
            },
            {
                fromGeneration: 5,
                effect: 'Only supereffective moves will hit.',
            },
            {
                fromGeneration: 6,
                effect: 'Only supereffective moves will hit.',
            },
            {
                fromGeneration: 7,
                effect: 'Its mysterious power only lets supereffective moves hit the Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'Its mysterious power only lets supereffective moves hit the Pokémon.',
            },
        ],
    },
    levitate: {
        slug: 'levitate',
        name: 'Levitate',
        id: 26,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Not hit by GROUND attacks.',
            },
            {
                fromGeneration: 4,
                effect: 'Gives full immunity to all Ground-type moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Gives full immunity to all Ground-type moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Gives full immunity to all Ground-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'By floating in the air, the Pokémon receives full immunity to all Ground-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'By floating in the air, the Pokémon receives full immunity to all Ground-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'By floating in the air, the Pokémon receives full immunity to all Ground-type moves.',
            },
        ],
    },
    'effect-spore': {
        slug: 'effect-spore',
        name: 'Effect Spore',
        id: 27,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Leaves spores on contact.',
            },
            {
                fromGeneration: 4,
                effect: 'Contact may paralyze, poison, or cause sleep.',
            },
            {
                fromGeneration: 5,
                effect: 'Contact may poison or cause paralysis or sleep.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact may poison or cause paralysis or sleep.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon may inflict poison, sleep, or paralysis on its attacker.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon may inflict poison, sleep, or paralysis on its attacker.',
            },
            {
                fromGeneration: 9,
                effect: 'Contact with the Pokémon may inflict poison, sleep, or paralysis on the attacker.',
            },
        ],
    },
    synchronize: {
        slug: 'synchronize',
        name: 'Synchronize',
        id: 28,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Passes on status problems.',
            },
            {
                fromGeneration: 4,
                effect: 'Passes on a burn, poison, or paralysis to the foe.',
            },
            {
                fromGeneration: 5,
                effect: 'Passes a burn, poison, or paralysis to the foe.',
            },
            {
                fromGeneration: 6,
                effect: 'Passes poison, paralyze, or burn to the Pokémon that inflicted it.',
            },
            {
                fromGeneration: 7,
                effect: 'The attacker will receive the same status condition if it inflicts a burn, poison, or paralysis to the Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'The attacker will receive the same status condition if it inflicts a burn, poison, or paralysis to the Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'If the Pokémon is burned, paralyzed, or poisoned by another Pokémon, that Pokémon will be inflicted with the same status condition.',
            },
        ],
    },
    'clear-body': {
        slug: 'clear-body',
        name: 'Clear Body',
        id: 29,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents ability reduction.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon’s stats from being lowered.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents other Pokémon’s moves or Abilities from lowering the Pokémon’s stats.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents other Pokémon’s moves or Abilities from lowering the Pokémon’s stats.',
            },
            {
                fromGeneration: 9,
                effect: "Prevents other Pokémon's moves or Abilities from lowering the Pokémon's stats.",
            },
        ],
    },
    'natural-cure': {
        slug: 'natural-cure',
        name: 'Natural Cure',
        id: 30,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Heals upon switching out.',
            },
            {
                fromGeneration: 4,
                effect: 'All status problems are healed upon switching out.',
            },
            {
                fromGeneration: 5,
                effect: 'All status problems heal when it switches out.',
            },
            {
                fromGeneration: 6,
                effect: 'All status conditions heal when the Pokémon switches out.',
            },
            {
                fromGeneration: 7,
                effect: 'All status conditions heal when the Pokémon switches out.',
            },
            {
                fromGeneration: 8,
                effect: 'All status conditions heal when the Pokémon switches out.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's status conditions are cured when it switches out.",
            },
        ],
    },
    'lightning-rod': {
        slug: 'lightning-rod',
        name: 'Lightning Rod',
        id: 31,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Draws electrical moves.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon draws in all Electric-type moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Draws in all Electric-type moves to up Sp. Attack.',
            },
            {
                fromGeneration: 6,
                effect: 'Draws in all Electric-type moves to boost its Sp. Atk stat.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon draws in all Electric-type moves. Instead of being hit by Electric-type moves, it boosts its Sp. Atk.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon draws in all Electric-type moves. Instead of being hit by Electric-type moves, it boosts its Sp. Atk.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon draws in all Electric-type moves. Instead of taking damage from them, its Sp. Atk stat is boosted.',
            },
        ],
    },
    'serene-grace': {
        slug: 'serene-grace',
        name: 'Serene Grace',
        id: 32,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Promotes added effects.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the likelihood of added effects appearing.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the likelihood of added effects appearing.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the likelihood of additional effects occurring.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the likelihood of additional effects occurring when attacking.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the likelihood of additional effects occurring when attacking.',
            },
            {
                fromGeneration: 9,
                effect: 'Raises the likelihood of additional effects occurring when the Pokémon uses its moves.',
            },
        ],
    },
    'swift-swim': {
        slug: 'swift-swim',
        name: 'Swift Swim',
        id: 33,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises SPEED in rain.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the Pokémon’s Speed in rain.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the Pokémon’s Speed in rain.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Speed stat in rain.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Speed stat in rain.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Speed stat in rain.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Speed stat in rain.",
            },
        ],
    },
    chlorophyll: {
        slug: 'chlorophyll',
        name: 'Chlorophyll',
        id: 34,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises SPEED in sunshine.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the Pokémon’s Speed in sunshine.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the Pokémon’s Speed in sunshine.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Speed stat in sunshine.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Speed stat in sunshine.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Speed stat in harsh sunlight.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Speed stat in harsh sunlight.",
            },
        ],
    },
    illuminate: {
        slug: 'illuminate',
        name: 'Illuminate',
        id: 35,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Encounter rate increases.',
            },
            {
                fromGeneration: 4,
                effect: 'Raises the likelihood of meeting wild Pokémon.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises the likelihood of meeting wild Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Raises the likelihood of meeting wild Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'Raises the likelihood of meeting wild Pokémon by illuminating the surroundings.',
            },
            {
                fromGeneration: 8,
                effect: 'Raises the likelihood of meeting wild Pokémon by illuminating the surroundings.',
            },
            {
                fromGeneration: 9,
                effect: 'By illuminating its surroundings, the Pokémon prevents its accuracy from being lowered.',
            },
        ],
    },
    trace: {
        slug: 'trace',
        name: 'Trace',
        id: 36,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Copies special ability.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon copies the foe’s ability.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon copies a foe’s Ability.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon copies an opposing Pokémon’s Ability.',
            },
            {
                fromGeneration: 7,
                effect: 'When it enters a battle, the Pokémon copies an opposing Pokémon’s Ability.',
            },
            {
                fromGeneration: 8,
                effect: 'When it enters a battle, the Pokémon copies an opposing Pokémon’s Ability.',
            },
            {
                fromGeneration: 9,
                effect: "When it enters a battle, the Pokémon copies an opposing Pokémon's Ability.",
            },
        ],
    },
    'huge-power': {
        slug: 'huge-power',
        name: 'Huge Power',
        id: 37,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises ATTACK.',
            },
            {
                fromGeneration: 4,
                effect: 'Raises the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Doubles the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Doubles the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: "Doubles the Pokémon's Attack stat.",
            },
        ],
    },
    'poison-point': {
        slug: 'poison-point',
        name: 'Poison Point',
        id: 38,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Poisons foe on contact.',
            },
            {
                fromGeneration: 4,
                effect: 'Contact with the Pokémon may poison the foe.',
            },
            {
                fromGeneration: 5,
                effect: 'Contact with the Pokémon may poison the attacker.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon may poison the attacker.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon may poison the attacker.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon may poison the attacker.',
            },
            {
                fromGeneration: 9,
                effect: 'Contact with the Pokémon may poison the attacker.',
            },
        ],
    },
    'inner-focus': {
        slug: 'inner-focus',
        name: 'Inner Focus',
        id: 39,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents flinching.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon is protected from flinching.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon is protected from flinching.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from flinching.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s intensely focused, and that protects the Pokémon from flinching.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s intensely focused, and that protects the Pokémon from flinching.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's intense focus prevents it from flinching or being affected by Intimidate.",
            },
        ],
    },
    'magma-armor': {
        slug: 'magma-armor',
        name: 'Magma Armor',
        id: 40,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents freezing.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from becoming frozen.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from becoming frozen.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from becoming frozen.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is covered with hot magma, which prevents the Pokémon from becoming frozen.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is covered with hot magma, which prevents the Pokémon from becoming frozen.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon’s hot magma coating prevents it from being frozen.',
            },
        ],
    },
    'water-veil': {
        slug: 'water-veil',
        name: 'Water Veil',
        id: 41,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents burns.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is covered with a water veil, which prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is covered with a water veil, which prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's water veil prevents it from being burned.",
            },
        ],
    },
    'magnet-pull': {
        slug: 'magnet-pull',
        name: 'Magnet Pull',
        id: 42,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Traps STEEL-type POKéMON.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents Steel-type Pokémon from escaping.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents Steel-type Pokémon from escaping.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents Steel-type Pokémon from escaping.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents Steel-type Pokémon from escaping using its magnetic force.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents Steel-type Pokémon from escaping using its magnetic force.',
            },
            {
                fromGeneration: 9,
                effect: 'Prevents Steel-type Pokémon from fleeing by pulling them in with magnetism.',
            },
        ],
    },
    soundproof: {
        slug: 'soundproof',
        name: 'Soundproof',
        id: 43,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Avoids sound-based moves.',
            },
            {
                fromGeneration: 4,
                effect: 'Gives full immunity to all sound-based moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Gives full immunity to all sound-based moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Gives full immunity to all sound-based moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Soundproofing of the Pokémon itself gives full immunity to all sound-based moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Soundproofing gives the Pokémon full immunity to all sound-based moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Soundproofing gives the Pokémon full immunity to all sound-based moves.',
            },
        ],
    },
    'rain-dish': {
        slug: 'rain-dish',
        name: 'Rain Dish',
        id: 44,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Slight HP recovery in rain.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon gradually recovers HP in rain.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon gradually regains HP in rain.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon gradually regains HP in rain.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon gradually regains HP in rain.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon gradually regains HP in rain.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon gradually regains HP in rain.',
            },
        ],
    },
    'sand-stream': {
        slug: 'sand-stream',
        name: 'Sand Stream',
        id: 45,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Summons a sandstorm.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon summons a sandstorm in battle.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon summons a sandstorm in battle.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon summons a sandstorm in battle.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon summons a sandstorm when it enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon summons a sandstorm when it enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon summons a sandstorm when it enters a battle.',
            },
        ],
    },
    pressure: {
        slug: 'pressure',
        name: 'Pressure',
        id: 46,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises foe’s PP usage.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon raises the foe’s PP usage.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon raises the foe’s PP usage.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon raises opposing Pokémon’s PP usage.',
            },
            {
                fromGeneration: 7,
                effect: 'By putting pressure on the opposing Pokémon, it raises their PP usage.',
            },
            {
                fromGeneration: 8,
                effect: 'By putting pressure on the opposing Pokémon, it raises their PP usage.',
            },
            {
                fromGeneration: 9,
                effect: 'Puts other Pokémon under pressure, causing them to expend more PP to use their moves.',
            },
        ],
    },
    'thick-fat': {
        slug: 'thick-fat',
        name: 'Thick Fat',
        id: 47,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Heat-and-cold protection.',
            },
            {
                fromGeneration: 4,
                effect: 'Raises resistance to Fire-​ and Ice-type moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Ups resistance to Fire-​ and Ice-type moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts resistance to Fire-​ and Ice-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is protected by a layer of thick fat, which halves the damage taken from Fire- and Ice-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is protected by a layer of thick fat, which halves the damage taken from Fire- and Ice-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is protected by a layer of thick fat, which halves the damage taken from Fire- and Ice-type moves.',
            },
        ],
    },
    'early-bird': {
        slug: 'early-bird',
        name: 'Early Bird',
        id: 48,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Awakens quickly from sleep.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon awakens quickly from sleep.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon awakens quickly from sleep.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon awakens quickly from sleep.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon awakens twice as fast as other Pokémon from sleep.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon awakens from sleep twice as fast as other Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon awakens from sleep twice as fast as other Pokémon.',
            },
        ],
    },
    'flame-body': {
        slug: 'flame-body',
        name: 'Flame Body',
        id: 49,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Burns the foe on contact.',
            },
            {
                fromGeneration: 4,
                effect: 'Contact with the Pokémon may burn the foe.',
            },
            {
                fromGeneration: 5,
                effect: 'Contact with the Pokémon may burn the attacker.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon may burn the attacker.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon may burn the attacker.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon may burn the attacker.',
            },
            {
                fromGeneration: 9,
                effect: 'Contact with the Pokémon may burn the attacker.',
            },
        ],
    },
    'run-away': {
        slug: 'run-away',
        name: 'Run Away',
        id: 50,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Makes escaping easier.',
            },
            {
                fromGeneration: 4,
                effect: 'Enables sure getaway from wild Pokémon.',
            },
            {
                fromGeneration: 5,
                effect: 'Enables a sure getaway from wild Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Enables a sure getaway from wild Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'Enables a sure getaway from wild Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'Enables a sure getaway from wild Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'Enables a sure getaway from wild Pokémon.',
            },
        ],
    },
    'keen-eye': {
        slug: 'keen-eye',
        name: 'Keen Eye',
        id: 51,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents loss of accuracy.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from losing accuracy.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents other Pokémon from lowering accuracy.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents other Pokémon from lowering accuracy.',
            },
            {
                fromGeneration: 7,
                effect: 'Keen eyes prevent other Pokémon from lowering this Pokémon’s accuracy.',
            },
            {
                fromGeneration: 8,
                effect: 'Keen eyes prevent other Pokémon from lowering this Pokémon’s accuracy.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's keen eyes prevent its accuracy from being lowered.",
            },
        ],
    },
    'hyper-cutter': {
        slug: 'hyper-cutter',
        name: 'Hyper Cutter',
        id: 52,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents ATTACK reduction.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Attack stat from being lowered.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents other Pokémon from lowering Attack stat.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents other Pokémon from lowering its Attack stat.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s proud of its powerful pincers. They prevent other Pokémon from lowering its Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s proud of its powerful pincers. They prevent other Pokémon from lowering its Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's prized, mighty pincers prevent other Pokémon from lowering its Attack stat.",
            },
        ],
    },
    pickup: {
        slug: 'pickup',
        name: 'Pickup',
        id: 53,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'May pick up items.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon may pick up items.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon may pick up items.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon may pick up items.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon may pick up the item an opposing Pokémon used during a battle. It may pick up items outside of battle, too.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon may pick up the item an opposing Pokémon used during a battle. It may pick up items outside of battle, too.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon may pick up an item another Pokémon used during a battle. It may pick up items outside of battle, too.',
            },
        ],
    },
    truant: {
        slug: 'truant',
        name: 'Truant',
        id: 54,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Moves only every two turns.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon can’t attack on consecutive turns.',
            },
            {
                fromGeneration: 5,
                effect: 'Pokémon can’t attack on consecutive turns.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon can’t attack on consecutive turns.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon can’t use a move the following turn if it uses one.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can’t use a move if it had used a move on the previous turn.',
            },
            {
                fromGeneration: 9,
                effect: 'Each time the Pokémon uses a move, it spends the next turn loafing around.',
            },
        ],
    },
    hustle: {
        slug: 'hustle',
        name: 'Hustle',
        id: 55,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Trades accuracy for power.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the Attack stat, but lowers accuracy.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the Attack stat, but lowers accuracy.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Attack stat, but lowers accuracy.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Attack stat, but lowers accuracy.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Attack stat, but lowers accuracy.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Attack stat but lowers its accuracy.",
            },
        ],
    },
    'cute-charm': {
        slug: 'cute-charm',
        name: 'Cute Charm',
        id: 56,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Infatuates on contact.',
            },
            {
                fromGeneration: 4,
                effect: 'Contact with the Pokémon may cause infatuation.',
            },
            {
                fromGeneration: 5,
                effect: 'Contact with the Pokémon may cause infatuation.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon may cause infatuation.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon may cause infatuation.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon may cause infatuation.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon may infatuate attackers that make direct contact with it.',
            },
        ],
    },
    plus: {
        slug: 'plus',
        name: 'Plus',
        id: 57,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Powers up with MINUS.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts Sp. Atk if another Pokémon has Minus.',
            },
            {
                fromGeneration: 5,
                effect: 'Ups Sp. Atk if another Pokémon has Plus or Minus.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Sp. Atk stat if another Pokémon has Plus or Minus.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
        ],
    },
    minus: {
        slug: 'minus',
        name: 'Minus',
        id: 58,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Powers up with PLUS.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts Sp. Atk if another Pokémon has Plus.',
            },
            {
                fromGeneration: 5,
                effect: 'Ups Sp. Atk if another Pokémon has Plus or Minus.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Sp. Atk stat if another Pokémon has Plus or Minus.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Sp. Atk stat of the Pokémon if an ally with the Plus or Minus Ability is also in battle.',
            },
        ],
    },
    forecast: {
        slug: 'forecast',
        name: 'Forecast',
        id: 59,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Changes with the weather.',
            },
            {
                fromGeneration: 4,
                effect: 'CASTFORM transforms with the weather.',
            },
            {
                fromGeneration: 5,
                effect: 'Castform transforms with the weather.',
            },
            {
                fromGeneration: 6,
                effect: 'Castform transforms with the weather.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon transforms with the weather to change its type to Water, Fire, or Ice.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon transforms with the weather to change its type to Water, Fire, or Ice.',
            },
        ],
    },
    'sticky-hold': {
        slug: 'sticky-hold',
        name: 'Sticky Hold',
        id: 60,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents item theft.',
            },
            {
                fromGeneration: 4,
                effect: 'Protects the Pokémon from item theft.',
            },
            {
                fromGeneration: 5,
                effect: 'Protects the Pokémon from item theft.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from item theft.',
            },
            {
                fromGeneration: 7,
                effect: 'Items held by the Pokémon are stuck fast and cannot be removed by other Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'Items held by the Pokémon are stuck fast and cannot be removed by other Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's held items cling to its sticky body and cannot be removed by other Pokémon.",
            },
        ],
    },
    'shed-skin': {
        slug: 'shed-skin',
        name: 'Shed Skin',
        id: 61,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Heals the body by shedding.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon may heal its own status problems.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon may heal its own status problems.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon may heal its own status conditions.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon may heal its own status conditions by shedding its skin.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon may heal its own status conditions by shedding its skin.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon may cure its own status conditions by shedding its skin.',
            },
        ],
    },
    guts: {
        slug: 'guts',
        name: 'Guts',
        id: 62,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups ATTACK if suffering.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts Attack if there is a status problem.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts Attack if there is a status problem.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Attack stat if the Pokémon has a status condition.',
            },
            {
                fromGeneration: 7,
                effect: 'It’s so gutsy that having a status condition boosts the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'It’s so gutsy that having a status condition boosts the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: "It's so gutsy that having a status condition boosts the Pokémon's Attack stat.",
            },
        ],
    },
    'marvel-scale': {
        slug: 'marvel-scale',
        name: 'Marvel Scale',
        id: 63,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups DEFENSE if suffering.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts Defense if there is a status problem.',
            },
            {
                fromGeneration: 5,
                effect: 'Ups Defense if there is a status problem.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Defense stat if the Pokémon has a status condition.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s marvelous scales boost the Defense stat if it has a status condition.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s marvelous scales boost the Defense stat if it has a status condition.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's marvelous scales boost its Defense stat if it has a status condition.",
            },
        ],
    },
    'liquid-ooze': {
        slug: 'liquid-ooze',
        name: 'Liquid Ooze',
        id: 64,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Draining causes injury.',
            },
            {
                fromGeneration: 4,
                effect: 'Inflicts damage on foes using any draining move.',
            },
            {
                fromGeneration: 5,
                effect: 'Damages attackers using any draining move.',
            },
            {
                fromGeneration: 6,
                effect: 'Damages attackers using any draining move.',
            },
            {
                fromGeneration: 7,
                effect: 'Oozed liquid has strong stench, which damages attackers using any draining move.',
            },
            {
                fromGeneration: 8,
                effect: 'The oozed liquid has a strong stench, which damages attackers using any draining move.',
            },
            {
                fromGeneration: 9,
                effect: "The strong stench of the Pokémon's oozed liquid damages attackers that use HP-draining moves.",
            },
        ],
    },
    overgrow: {
        slug: 'overgrow',
        name: 'Overgrow',
        id: 65,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups GRASS moves in a pinch.',
            },
            {
                fromGeneration: 4,
                effect: 'Powers up Grass-type moves in a pinch.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up Grass-type moves in a pinch.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up Grass-type moves when the Pokémon is in trouble.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up Grass-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up Grass-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 9,
                effect: "Powers up Grass-type moves when the Pokémon's HP is low.",
            },
        ],
    },
    blaze: {
        slug: 'blaze',
        name: 'Blaze',
        id: 66,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups FIRE moves in a pinch.',
            },
            {
                fromGeneration: 4,
                effect: 'Powers up Fire-type moves in a pinch.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up Fire-type moves in a pinch.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up Fire-type moves when the Pokémon is in trouble.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up Fire-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up Fire-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 9,
                effect: "Powers up Fire-type moves when the Pokémon's HP is low.",
            },
        ],
    },
    torrent: {
        slug: 'torrent',
        name: 'Torrent',
        id: 67,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups WATER moves in a pinch.',
            },
            {
                fromGeneration: 4,
                effect: 'Powers up Water-type moves in a pinch.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up Water-type moves in a pinch.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up Water-type moves when the Pokémon is in trouble.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up Water-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up Water-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 9,
                effect: "Powers up Water-type moves when the Pokémon's HP is low.",
            },
        ],
    },
    swarm: {
        slug: 'swarm',
        name: 'Swarm',
        id: 68,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Ups BUG moves in a pinch.',
            },
            {
                fromGeneration: 4,
                effect: 'Powers up Bug-type moves in a pinch.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up Bug-type moves in a pinch.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up Bug-type moves when the Pokémon is in trouble.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up Bug-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up Bug-type moves when the Pokémon’s HP is low.',
            },
            {
                fromGeneration: 9,
                effect: "Powers up Bug-type moves when the Pokémon's HP is low.",
            },
        ],
    },
    'rock-head': {
        slug: 'rock-head',
        name: 'Rock Head',
        id: 69,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents recoil damage.',
            },
            {
                fromGeneration: 4,
                effect: 'Protects the Pokémon from recoil damage.',
            },
            {
                fromGeneration: 5,
                effect: 'Protects the Pokémon from recoil damage.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from recoil damage.',
            },
            {
                fromGeneration: 7,
                effect: 'Protects the Pokémon from recoil damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Protects the Pokémon from recoil damage.',
            },
            {
                fromGeneration: 9,
                effect: 'Protects the Pokémon from recoil damage.',
            },
        ],
    },
    drought: {
        slug: 'drought',
        name: 'Drought',
        id: 70,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Summons sunlight in battle.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon makes it sunny if it is in battle.',
            },
            {
                fromGeneration: 5,
                effect: 'Turns the sunlight harsh if it is in battle.',
            },
            {
                fromGeneration: 6,
                effect: 'Turns the sunlight harsh when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 7,
                effect: 'Turns the sunlight harsh when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Turns the sunlight harsh when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Turns the sunlight harsh when the Pokémon enters a battle.',
            },
        ],
    },
    'arena-trap': {
        slug: 'arena-trap',
        name: 'Arena Trap',
        id: 71,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents fleeing.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the foe from fleeing.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the foe from fleeing.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents opposing Pokémon from fleeing.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents opposing Pokémon from fleeing.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents opposing Pokémon from fleeing.',
            },
            {
                fromGeneration: 9,
                effect: 'Prevents opposing Pokémon from fleeing from battle.',
            },
        ],
    },
    'vital-spirit': {
        slug: 'vital-spirit',
        name: 'Vital Spirit',
        id: 72,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents sleep.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents the Pokémon from falling asleep.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is full of vitality, and that prevents it from falling asleep.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is full of vitality, and that prevents it from falling asleep.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is full of vitality, and that prevents it from falling asleep.',
            },
        ],
    },
    'white-smoke': {
        slug: 'white-smoke',
        name: 'White Smoke',
        id: 73,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Prevents ability reduction.',
            },
            {
                fromGeneration: 4,
                effect: 'Prevents the Pokémon’s stats from being lowered.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is protected by its white smoke, which prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is protected by its white smoke, which prevents other Pokémon from lowering its stats.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is protected by its white smoke, which prevents other Pokémon from lowering its stats.',
            },
        ],
    },
    'pure-power': {
        slug: 'pure-power',
        name: 'Pure Power',
        id: 74,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Raises ATTACK.',
            },
            {
                fromGeneration: 4,
                effect: 'Boosts the power of physical attacks.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Attack stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Using its pure power, the Pokémon doubles its Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Using its pure power, the Pokémon doubles its Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: 'Using its pure power, the Pokémon doubles its Attack stat.',
            },
        ],
    },
    'shell-armor': {
        slug: 'shell-armor',
        name: 'Shell Armor',
        id: 75,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Blocks critical hits.',
            },
            {
                fromGeneration: 4,
                effect: 'The Pokémon is protected against critical hits.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon is protected against critical hits.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 7,
                effect: 'A hard shell protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 8,
                effect: 'A hard shell protects the Pokémon from critical hits.',
            },
            {
                fromGeneration: 9,
                effect: 'A hard shell protects the Pokémon from critical hits.',
            },
        ],
    },
    'air-lock': {
        slug: 'air-lock',
        name: 'Air Lock',
        id: 76,
        introducedInGeneration: 3,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 3,
                effect: 'Negates weather effects.',
            },
            {
                fromGeneration: 4,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 5,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 6,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 7,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 8,
                effect: 'Eliminates the effects of weather.',
            },
            {
                fromGeneration: 9,
                effect: 'Eliminates the effects of weather.',
            },
        ],
    },
    'tangled-feet': {
        slug: 'tangled-feet',
        name: 'Tangled Feet',
        id: 77,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises evasion if the Pokémon is confused.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises evasion if the Pokémon is confused.',
            },
            {
                fromGeneration: 6,
                effect: 'Raises evasion if the Pokémon is confused.',
            },
            {
                fromGeneration: 7,
                effect: 'Raises evasion if the Pokémon is confused.',
            },
            {
                fromGeneration: 8,
                effect: 'Raises evasiveness if the Pokémon is confused.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's evasiveness if it is confused.",
            },
        ],
    },
    'motor-drive': {
        slug: 'motor-drive',
        name: 'Motor Drive',
        id: 78,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises Speed if hit by an Electric-type move.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises Speed if hit by an Electric-type move.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Speed stat when it’s hit by an Electric-type move.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts its Speed stat if hit by an Electric-type move, instead of taking damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts its Speed stat if hit by an Electric-type move instead of taking damage.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon takes no damage when hit by Electric-type moves. Instead, its Speed stat is boosted.',
            },
        ],
    },
    rivalry: {
        slug: 'rivalry',
        name: 'Rivalry',
        id: 79,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises Attack if the foe is of the same gender.',
            },
            {
                fromGeneration: 5,
                effect: 'Deals more damage to a Pokémon of same gender.',
            },
            {
                fromGeneration: 6,
                effect: 'Deals more damage to Pokémon of the same gender.',
            },
            {
                fromGeneration: 7,
                effect: 'Becomes competitive and deals more damage to Pokémon of the same gender, but deals less to Pokémon of the opposite gender.',
            },
            {
                fromGeneration: 8,
                effect: 'Becomes competitive and deals more damage to Pokémon of the same gender, but deals less to Pokémon of the opposite gender.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's competitive spirit makes it deal more damage to Pokémon of the same gender, but less damage to Pokémon of the opposite gender.",
            },
        ],
    },
    steadfast: {
        slug: 'steadfast',
        name: 'Steadfast',
        id: 80,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises Speed each time the Pokémon flinches.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises Speed each time the Pokémon flinches.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Speed stat each time the Pokémon flinches.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s determination boosts the Speed stat each time the Pokémon flinches.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s determination boosts the Speed stat each time the Pokémon flinches.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's determination boosts its Speed stat every time it flinches.",
            },
        ],
    },
    'snow-cloak': {
        slug: 'snow-cloak',
        name: 'Snow Cloak',
        id: 81,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises evasion in a hailstorm.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises evasion in a hailstorm.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts evasion in a hailstorm.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts evasion in a hailstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts evasiveness in a hailstorm.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's evasiveness in snow.",
            },
        ],
    },
    gluttony: {
        slug: 'gluttony',
        name: 'Gluttony',
        id: 82,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Encourages the early use of a held Berry.',
            },
            {
                fromGeneration: 5,
                effect: 'Encourages the early use of a held Berry.',
            },
            {
                fromGeneration: 6,
                effect: 'Makes the Pokémon use a held Berry earlier than usual.',
            },
            {
                fromGeneration: 7,
                effect: 'Makes the Pokémon eat a held Berry when its HP drops to half or less, which is sooner than usual.',
            },
            {
                fromGeneration: 8,
                effect: 'Makes the Pokémon eat a held Berry when its HP drops to half or less, which is sooner than usual.',
            },
            {
                fromGeneration: 9,
                effect: 'If the Pokémon is holding a Berry to be eaten when its HP is low, it will instead eat the Berry when its HP drops to half or less.',
            },
        ],
    },
    'anger-point': {
        slug: 'anger-point',
        name: 'Anger Point',
        id: 83,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises Attack upon taking a critical hit.',
            },
            {
                fromGeneration: 5,
                effect: 'Maxes Attack after taking a critical hit.',
            },
            {
                fromGeneration: 6,
                effect: 'Maxes the Attack stat after the Pokémon takes a critical hit.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is angered when it takes a critical hit, and that maxes its Attack stat.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is angered when it takes a critical hit, and that maxes its Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is angered when it takes a critical hit, and that maxes its Attack stat.',
            },
        ],
    },
    unburden: {
        slug: 'unburden',
        name: 'Unburden',
        id: 84,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Raises Speed if a held item is used.',
            },
            {
                fromGeneration: 5,
                effect: 'Raises Speed if a held item is used.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Speed stat if its held item is used or lost.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Speed stat if the Pokémon’s held item is used or lost.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Speed stat if the Pokémon’s held item is used or lost.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Speed stat if the Pokémon's held item is used or lost.",
            },
        ],
    },
    heatproof: {
        slug: 'heatproof',
        name: 'Heatproof',
        id: 85,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Weakens the power of Fire-type moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Weakens the power of Fire-type moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Weakens the power of Fire-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'The heatproof body of the Pokémon halves the damage from Fire-type moves that hit it.',
            },
            {
                fromGeneration: 8,
                effect: 'The heatproof body of the Pokémon halves the damage from Fire-type moves that hit it.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's heatproof body halves the damage taken from Fire-type moves.",
            },
        ],
    },
    simple: {
        slug: 'simple',
        name: 'Simple',
        id: 86,
        introducedInGeneration: 4,
        isDangerous: true,
        dangerousFromGeneration: 1,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon is prone to wild stat changes.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon is prone to wild stat changes.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon is prone to wild stat changes.',
            },
            {
                fromGeneration: 7,
                effect: 'The stat changes the Pokémon receives are doubled.',
            },
            {
                fromGeneration: 8,
                effect: 'The stat changes the Pokémon receives are doubled.',
            },
            {
                fromGeneration: 9,
                effect: "Doubles the effects of the Pokémon's stat changes.",
            },
        ],
    },
    'dry-skin': {
        slug: 'dry-skin',
        name: 'Dry Skin',
        id: 87,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Reduces HP if it is hot. Water restores HP.',
            },
            {
                fromGeneration: 5,
                effect: 'Reduces HP if it is hot. Water restores HP.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces HP if it’s hot. Water restores HP.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores HP in rain or when hit by Water-type moves. Reduces HP in sunshine, and increases the damage received from Fire-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores HP in rain or when hit by Water-type moves. Reduces HP in harsh sunlight, and increases the damage received from Fire-type moves.',
            },
            {
                fromGeneration: 9,
                effect: "Restores the Pokémon's HP in rain or when it is hit by Water-type moves. Reduces HP in harsh sunlight, and increases the damage received from Fire-type moves.",
            },
        ],
    },
    download: {
        slug: 'download',
        name: 'Download',
        id: 88,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Adjusts power according to the foe’s ability.',
            },
            {
                fromGeneration: 5,
                effect: 'Adjusts power according to a foe’s defenses.',
            },
            {
                fromGeneration: 6,
                effect: 'Adjusts power based on an opposing Pokémon’s stats.',
            },
            {
                fromGeneration: 7,
                effect: 'Compares an opposing Pokémon’s Defense and Sp. Def stats before raising its own Attack or Sp. Atk stat—whichever will be more effective.',
            },
            {
                fromGeneration: 8,
                effect: 'Compares an opposing Pokémon’s Defense and Sp. Def stats before raising its own Attack or Sp. Atk stat—whichever will be more effective.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon compares an opposing Pokémon's Defense and Sp. Def stats before raising its own Attack or Sp. Atk stat—whichever will be more effective.",
            },
        ],
    },
    'iron-fist': {
        slug: 'iron-fist',
        name: 'Iron Fist',
        id: 89,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Boosts the power of punching moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts the power of punching moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up punching moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up punching moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up punching moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up punching moves.',
            },
        ],
    },
    'poison-heal': {
        slug: 'poison-heal',
        name: 'Poison Heal',
        id: 90,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Restores HP if the Pokémon is poisoned.',
            },
            {
                fromGeneration: 5,
                effect: 'Restores HP if the Pokémon is poisoned.',
            },
            {
                fromGeneration: 6,
                effect: 'Restores HP if the Pokémon is poisoned.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores HP if the Pokémon is poisoned, instead of losing HP.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores HP if the Pokémon is poisoned instead of losing HP.',
            },
            {
                fromGeneration: 9,
                effect: 'If poisoned, the Pokémon has its HP restored instead of taking damage.',
            },
        ],
    },
    adaptability: {
        slug: 'adaptability',
        name: 'Adaptability',
        id: 91,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up moves of the same type.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up moves of the same type.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up moves of the same type as the Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up moves of the same type as the Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up moves of the same type as the Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up moves of the same type as the Pokémon.',
            },
        ],
    },
    'skill-link': {
        slug: 'skill-link',
        name: 'Skill Link',
        id: 92,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Increases the frequency of multi-strike moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Increases the frequency of multi-strike moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Increases the number of times multi-strike moves hit.',
            },
            {
                fromGeneration: 7,
                effect: 'Maximizes the number of times multi-strike moves hit.',
            },
            {
                fromGeneration: 8,
                effect: 'Maximizes the number of times multistrike moves hit.',
            },
            {
                fromGeneration: 9,
                effect: 'Maximizes the number of times multistrike moves hit.',
            },
        ],
    },
    hydration: {
        slug: 'hydration',
        name: 'Hydration',
        id: 93,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Heals status problems if it is raining.',
            },
            {
                fromGeneration: 5,
                effect: 'Heals status problems if it is raining.',
            },
            {
                fromGeneration: 6,
                effect: 'Heals status conditions if it’s raining.',
            },
            {
                fromGeneration: 7,
                effect: 'Heals status conditions if it’s raining.',
            },
            {
                fromGeneration: 8,
                effect: 'Heals status conditions if it’s raining.',
            },
            {
                fromGeneration: 9,
                effect: "Cures the Pokémon's status conditions in rain.",
            },
        ],
    },
    'solar-power': {
        slug: 'solar-power',
        name: 'Solar Power',
        id: 94,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Boosts Sp. Atk, but lowers HP in sunshine.',
            },
            {
                fromGeneration: 5,
                effect: 'In sunshine, Sp. Atk is boosted but HP decreases.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Sp. Atk stat in sunny weather, but HP decreases.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Sp. Atk stat in sunny weather, but HP decreases every turn.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Sp. Atk stat in harsh sunlight, but HP decreases every turn.',
            },
            {
                fromGeneration: 9,
                effect: "In harsh sunlight, the Pokémon's Sp. Atk stat is boosted, but its HP decreases every turn.",
            },
        ],
    },
    'quick-feet': {
        slug: 'quick-feet',
        name: 'Quick Feet',
        id: 95,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Boosts Speed if there is a status problem.',
            },
            {
                fromGeneration: 5,
                effect: 'Boosts Speed if there is a status problem.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Speed stat if the Pokémon has a status condition.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Speed stat if the Pokémon has a status condition.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Speed stat if the Pokémon has a status condition.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Speed stat if the Pokémon has a status condition.',
            },
        ],
    },
    normalize: {
        slug: 'normalize',
        name: 'Normalize',
        id: 96,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'All the Pokémon’s moves become the Normal type.',
            },
            {
                fromGeneration: 5,
                effect: 'All the Pokémon’s moves become the Normal type.',
            },
            {
                fromGeneration: 6,
                effect: 'All the Pokémon’s moves become Normal type.',
            },
            {
                fromGeneration: 7,
                effect: 'All the Pokémon’s moves become Normal type. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 8,
                effect: 'All the Pokémon’s moves become Normal type. The power of those moves is boosted a little.',
            },
        ],
    },
    sniper: {
        slug: 'sniper',
        name: 'Sniper',
        id: 97,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up moves if they become critical hits.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up moves if they become critical hits.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up moves if they become critical hits.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up moves if they become critical hits when attacking.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up moves if they become critical hits when attacking.',
            },
            {
                fromGeneration: 9,
                effect: "If the Pokémon's attack lands a critical hit, the attack is powered up even further.",
            },
        ],
    },
    'magic-guard': {
        slug: 'magic-guard',
        name: 'Magic Guard',
        id: 98,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon only takes damage from attacks.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon only takes damage from attacks.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon only takes damage from attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon only takes damage from attacks.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon only takes damage from attacks.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon only takes damage from attacks.',
            },
        ],
    },
    'no-guard': {
        slug: 'no-guard',
        name: 'No Guard',
        id: 99,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Ensures the Pokémon and its foe’s attacks land.',
            },
            {
                fromGeneration: 5,
                effect: 'Ensures attacks by or against the Pokémon land.',
            },
            {
                fromGeneration: 6,
                effect: 'Ensures attacks by or against the Pokémon land.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon employs no-guard tactics to ensure incoming and outgoing attacks always land.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon employs no-guard tactics to ensure incoming and outgoing attacks always land.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon employs no-guard tactics to ensure incoming and outgoing attacks always land.',
            },
        ],
    },
    stall: {
        slug: 'stall',
        name: 'Stall',
        id: 100,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon moves after even slower foes.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon moves after all other Pokémon do.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon moves after all other Pokémon do.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon moves after all other Pokémon do.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon moves after all other Pokémon do.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is always the last to use its moves.',
            },
        ],
    },
    technician: {
        slug: 'technician',
        name: 'Technician',
        id: 101,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up the Pokémon’s weaker moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up the Pokémon’s weaker moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up the Pokémon’s weaker moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up the Pokémon’s weaker moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up the Pokémon’s weaker moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up weak moves so the Pokémon can deal more damage with them.',
            },
        ],
    },
    'leaf-guard': {
        slug: 'leaf-guard',
        name: 'Leaf Guard',
        id: 102,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Prevents status problems in sunny weather.',
            },
            {
                fromGeneration: 5,
                effect: 'Prevents problems with status in sunny weather.',
            },
            {
                fromGeneration: 6,
                effect: 'Prevents status conditions in sunny weather.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents status conditions in sunny weather.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents status conditions in harsh sunlight.',
            },
            {
                fromGeneration: 9,
                effect: 'Prevents status conditions in harsh sunlight.',
            },
        ],
    },
    klutz: {
        slug: 'klutz',
        name: 'Klutz',
        id: 103,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon can’t use any held items.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon can’t use any held items.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon can’t use any held items.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon can’t use any held items.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can’t use any held items.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon can't use any held items.",
            },
        ],
    },
    'mold-breaker': {
        slug: 'mold-breaker',
        name: 'Mold Breaker',
        id: 104,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Moves can be used regardless of abilities.',
            },
            {
                fromGeneration: 5,
                effect: 'Moves can be used regardless of Abilities.',
            },
            {
                fromGeneration: 6,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 7,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 8,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's moves are unimpeded by the Ability of the target.",
            },
        ],
    },
    'super-luck': {
        slug: 'super-luck',
        name: 'Super Luck',
        id: 105,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Heightens the critical-hit ratios of moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Heightens the critical-hit ratios of moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the critical-hit ratios of moves.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon is so lucky that the critical-hit ratios of its moves are boosted.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon is so lucky that the critical-hit ratios of its moves are boosted.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is so lucky that the critical-hit ratios of its moves are boosted.',
            },
        ],
    },
    aftermath: {
        slug: 'aftermath',
        name: 'Aftermath',
        id: 106,
        introducedInGeneration: 4,
        isDangerous: true,
        dangerousFromGeneration: 1,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Damages the foe landing the finishing hit.',
            },
            {
                fromGeneration: 5,
                effect: 'Damages the attacker landing the finishing hit.',
            },
            {
                fromGeneration: 6,
                effect: 'Damages the attacker landing the finishing hit.',
            },
            {
                fromGeneration: 7,
                effect: 'Damages the attacker if it contacts the Pokémon with a finishing hit.',
            },
            {
                fromGeneration: 8,
                effect: 'Damages the attacker if it contacts the Pokémon with a finishing hit.',
            },
            {
                fromGeneration: 9,
                effect: 'Damages the attacker if it knocks out the Pokémon with a move that makes direct contact.',
            },
        ],
    },
    anticipation: {
        slug: 'anticipation',
        name: 'Anticipation',
        id: 107,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Senses the foe’s dangerous moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Senses a foe’s dangerous moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Senses an opposing Pokémon’s dangerous moves.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon can sense an opposing Pokémon’s dangerous moves.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can sense an opposing Pokémon’s dangerous moves.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon can sense an opposing Pokémon's dangerous moves.",
            },
        ],
    },
    forewarn: {
        slug: 'forewarn',
        name: 'Forewarn',
        id: 108,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Determines what moves the foe has.',
            },
            {
                fromGeneration: 5,
                effect: 'Determines what moves a foe has.',
            },
            {
                fromGeneration: 6,
                effect: 'Determines what moves an opposing Pokémon has.',
            },
            {
                fromGeneration: 7,
                effect: 'When it enters a battle, the Pokémon can tell one of the moves an opposing Pokémon has.',
            },
            {
                fromGeneration: 8,
                effect: 'When it enters a battle, the Pokémon can tell one of the moves an opposing Pokémon has.',
            },
            {
                fromGeneration: 9,
                effect: 'When it enters a battle, the Pokémon can tell one of the moves an opposing Pokémon has.',
            },
        ],
    },
    unaware: {
        slug: 'unaware',
        name: 'Unaware',
        id: 109,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Ignores any change in ability by the foe.',
            },
            {
                fromGeneration: 5,
                effect: 'Ignores any stat changes in the Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Ignores the opposing Pokémon’s stat changes.',
            },
            {
                fromGeneration: 7,
                effect: 'When attacking, the Pokémon ignores the target Pokémon’s stat changes.',
            },
            {
                fromGeneration: 8,
                effect: 'When attacking, the Pokémon ignores the target Pokémon’s stat changes.',
            },
            {
                fromGeneration: 9,
                effect: "When attacking, the Pokémon ignores the target's stat changes.",
            },
        ],
    },
    'tinted-lens': {
        slug: 'tinted-lens',
        name: 'Tinted Lens',
        id: 110,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up “not very effective” moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up “not very effective” moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up “not very effective” moves.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon can use “not very effective” moves to deal regular damage. ',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can use “not very effective” moves to deal regular damage.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon can use “not very effective” moves to deal regular damage.',
            },
        ],
    },
    filter: {
        slug: 'filter',
        name: 'Filter',
        id: 111,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers down super­ effective moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Reduces damage from supereffective attacks.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces damage from supereffective attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
            {
                fromGeneration: 9,
                effect: 'Reduces the power of supereffective attacks that hit the Pokémon.',
            },
        ],
    },
    'slow-start': {
        slug: 'slow-start',
        name: 'Slow Start',
        id: 112,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Temporarily halves Attack and Speed.',
            },
            {
                fromGeneration: 5,
                effect: 'Temporarily halves Attack and Speed.',
            },
            {
                fromGeneration: 6,
                effect: 'Temporarily halves the Pokémon’s Attack and Speed stats.',
            },
            {
                fromGeneration: 7,
                effect: 'For five turns, the Pokémon’s Attack and Speed stats are halved.',
            },
            {
                fromGeneration: 8,
                effect: 'For five turns, the Pokémon’s Attack and Speed stats are halved.',
            },
            {
                fromGeneration: 9,
                effect: "For five turns, the Pokémon's Attack and Speed stats are halved.",
            },
        ],
    },
    scrappy: {
        slug: 'scrappy',
        name: 'Scrappy',
        id: 113,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Enables moves to hit Ghost-type foes.',
            },
            {
                fromGeneration: 5,
                effect: 'Enables moves to hit Ghost-type Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Makes Normal- and Fighting-type moves hit Ghost-type Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon can hit Ghost-type Pokémon with Normal- and Fighting-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can hit Ghost-type Pokémon with Normal- and Fighting-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon can hit Ghost-type Pokémon with Normal- and Fighting-type moves. It is also unaffected by Intimidate.',
            },
        ],
    },
    'storm-drain': {
        slug: 'storm-drain',
        name: 'Storm Drain',
        id: 114,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon draws in all Water-type moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Draws in all Water-type moves to up Sp. Attack.',
            },
            {
                fromGeneration: 6,
                effect: 'Draws in all Water-type moves to boost its Sp. Atk stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Draws in all Water-type moves. Instead of being hit by Water-type moves, it boosts its Sp. Atk.',
            },
            {
                fromGeneration: 8,
                effect: 'Draws in all Water-type moves. Instead of being hit by Water-type moves, it boosts its Sp. Atk.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon draws in all Water-type moves. Instead of taking damage from them, its Sp. Atk stat is boosted.',
            },
        ],
    },
    'ice-body': {
        slug: 'ice-body',
        name: 'Ice Body',
        id: 115,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon regains HP in a hailstorm.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon gradually regains HP in a hailstorm.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon gradually regains HP in a hailstorm.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon gradually regains HP in a hailstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon gradually regains HP in a hailstorm.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon gradually regains HP in snow.',
            },
        ],
    },
    'solid-rock': {
        slug: 'solid-rock',
        name: 'Solid Rock',
        id: 116,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers down super­ effective moves.',
            },
            {
                fromGeneration: 5,
                effect: 'Reduces damage from supereffective attacks.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces damage from supereffective attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
            {
                fromGeneration: 9,
                effect: 'Reduces the power of supereffective attacks that hit the Pokémon.',
            },
        ],
    },
    'snow-warning': {
        slug: 'snow-warning',
        name: 'Snow Warning',
        id: 117,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon summons a hailstorm in battle.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon summons a hailstorm in battle.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon summons a hailstorm when it enters a battle.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon summons a hailstorm when it enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon summons a hailstorm when it enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon makes it snow when it enters a battle.',
            },
        ],
    },
    'honey-gather': {
        slug: 'honey-gather',
        name: 'Honey Gather',
        id: 118,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon may gather Honey from somewhere.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon may gather Honey from somewhere.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon may gather Honey from somewhere.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon may gather Honey after a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon may gather Honey after a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon may gather Honey after a battle.',
            },
        ],
    },
    frisk: {
        slug: 'frisk',
        name: 'Frisk',
        id: 119,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'The Pokémon can check the foe’s held item.',
            },
            {
                fromGeneration: 5,
                effect: 'The Pokémon can check a foe’s held item.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon can check an opposing Pokémon’s held item.',
            },
            {
                fromGeneration: 7,
                effect: 'When it enters a battle, the Pokémon can check an opposing Pokémon’s held item.',
            },
            {
                fromGeneration: 8,
                effect: 'When it enters a battle, the Pokémon can check an opposing Pokémon’s held item.',
            },
            {
                fromGeneration: 9,
                effect: "When it enters a battle, the Pokémon can check an opposing Pokémon's held item.",
            },
        ],
    },
    reckless: {
        slug: 'reckless',
        name: 'Reckless',
        id: 120,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up moves that have recoil damage.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up moves that have recoil damage.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up moves that have recoil damage.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up moves that have recoil damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up moves that have recoil damage.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up moves that have recoil damage.',
            },
        ],
    },
    multitype: {
        slug: 'multitype',
        name: 'Multitype',
        id: 121,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Changes type to match the held Plate.',
            },
            {
                fromGeneration: 5,
                effect: 'Changes type to match the held Plate.',
            },
            {
                fromGeneration: 6,
                effect: 'Changes the Pokémon’s type to match the Plate it holds.',
            },
            {
                fromGeneration: 7,
                effect: 'Changes the Pokémon’s type to match the Plate or Z-Crystal it holds.',
            },
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s type to match the Plate or Z-Crystal it holds.',
            },
            {
                fromGeneration: 9,
                effect: "Changes the Pokémon's type to match the plate it holds.",
            },
        ],
    },
    'flower-gift': {
        slug: 'flower-gift',
        name: 'Flower Gift',
        id: 122,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Powers up party Pokémon when it is sunny.',
            },
            {
                fromGeneration: 5,
                effect: 'Powers up party Pokémon when it is sunny.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up party Pokémon when it is sunny.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Attack and Sp. Def stats of itself and allies when it is sunny.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Attack and Sp. Def stats of itself and allies in harsh sunlight.',
            },
        ],
    },
    'bad-dreams': {
        slug: 'bad-dreams',
        name: 'Bad Dreams',
        id: 123,
        introducedInGeneration: 4,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 4,
                effect: 'Reduces a sleeping foe’s HP.',
            },
            {
                fromGeneration: 5,
                effect: 'Reduces a sleeping foe’s HP.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces the HP of sleeping opposing Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'Reduces the HP of sleeping opposing Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the HP of sleeping opposing Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'Damages opposing Pokémon that are asleep.',
            },
        ],
    },
    pickpocket: {
        slug: 'pickpocket',
        name: 'Pickpocket',
        id: 124,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Steals an item when hit by another Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Steals an item from an attacker that made direct contact.',
            },
            {
                fromGeneration: 7,
                effect: 'Steals an item from an attacker that made direct contact.',
            },
            {
                fromGeneration: 8,
                effect: 'Steals an item from an attacker that made direct contact.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon steals the held item from attackers that made direct contact with it.',
            },
        ],
    },
    'sheer-force': {
        slug: 'sheer-force',
        name: 'Sheer Force',
        id: 125,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Removes added effects to increase move damage.',
            },
            {
                fromGeneration: 6,
                effect: 'Removes additional effects to increase move damage.',
            },
            {
                fromGeneration: 7,
                effect: 'Removes additional effects to increase the power of moves when attacking.',
            },
            {
                fromGeneration: 8,
                effect: 'Removes additional effects to increase the power of moves when attacking.',
            },
            {
                fromGeneration: 9,
                effect: "Removes any additional effects from the Pokémon's moves, but increases the moves' power.",
            },
        ],
    },
    contrary: {
        slug: 'contrary',
        name: 'Contrary',
        id: 126,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Makes stat changes have an opposite effect.',
            },
            {
                fromGeneration: 6,
                effect: 'Makes stat changes have an opposite effect.',
            },
            {
                fromGeneration: 7,
                effect: 'Makes stat changes have an opposite effect.',
            },
            {
                fromGeneration: 8,
                effect: 'Makes stat changes have an opposite effect.',
            },
            {
                fromGeneration: 9,
                effect: 'Reverses any stat changes affecting the Pokémon so that attempts to boost its stats instead lower them—and attempts to lower its stats will boost them.',
            },
        ],
    },
    unnerve: {
        slug: 'unnerve',
        name: 'Unnerve',
        id: 127,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Makes the foe nervous and unable to eat Berries.',
            },
            {
                fromGeneration: 6,
                effect: 'Unnerves opposing Pokémon and makes them unable to eat Berries.',
            },
            {
                fromGeneration: 7,
                effect: 'Unnerves opposing Pokémon and makes them unable to eat Berries.',
            },
            {
                fromGeneration: 8,
                effect: 'Unnerves opposing Pokémon and makes them unable to eat Berries.',
            },
            {
                fromGeneration: 9,
                effect: 'Unnerves opposing Pokémon and makes them unable to eat Berries.',
            },
        ],
    },
    defiant: {
        slug: 'defiant',
        name: 'Defiant',
        id: 128,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'When its stats are lowered its Attack increases.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Attack stat when its stats are lowered.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Attack stat sharply when its stats are lowered.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Attack stat sharply when its stats are lowered.',
            },
            {
                fromGeneration: 9,
                effect: 'If the Pokémon has any stat lowered by an opposing Pokémon, its Attack stat will be boosted sharply.',
            },
        ],
    },
    defeatist: {
        slug: 'defeatist',
        name: 'Defeatist',
        id: 129,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Lowers stats when HP becomes half or less.',
            },
            {
                fromGeneration: 6,
                effect: 'Lowers stats when HP becomes half or less.',
            },
            {
                fromGeneration: 7,
                effect: 'Halves the Pokémon’s Attack and Sp. Atk stats when its HP becomes half or less.',
            },
            {
                fromGeneration: 8,
                effect: 'Halves the Pokémon’s Attack and Sp. Atk stats when its HP becomes half or less.',
            },
        ],
    },
    'cursed-body': {
        slug: 'cursed-body',
        name: 'Cursed Body',
        id: 130,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'May disable a move used on the Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'May disable a move used on the Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'May disable a move used on the Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'May disable a move used on the Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'May disable a move that has dealt damage to the Pokémon.',
            },
        ],
    },
    healer: {
        slug: 'healer',
        name: 'Healer',
        id: 131,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'May heal an ally’s status conditions.',
            },
            {
                fromGeneration: 6,
                effect: 'Sometimes heals an ally’s status condition.',
            },
            {
                fromGeneration: 7,
                effect: 'Sometimes heals an ally’s status condition.',
            },
            {
                fromGeneration: 8,
                effect: 'Sometimes heals an ally’s status condition.',
            },
            {
                fromGeneration: 9,
                effect: "Sometimes cures the status conditions of the Pokémon's allies.",
            },
        ],
    },
    'friend-guard': {
        slug: 'friend-guard',
        name: 'Friend Guard',
        id: 132,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Reduces damage done to allies.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces damage done to allies.',
            },
            {
                fromGeneration: 7,
                effect: 'Reduces damage done to allies.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces damage done to allies.',
            },
            {
                fromGeneration: 9,
                effect: 'Reduces damage dealt to allies.',
            },
        ],
    },
    'weak-armor': {
        slug: 'weak-armor',
        name: 'Weak Armor',
        id: 133,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Physical attacks lower Defense and raise Speed.',
            },
            {
                fromGeneration: 6,
                effect: 'Physical attacks lower its Defense stat and raise its Speed stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Physical attacks to the Pokémon lower its Defense stat but sharply raise its Speed stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Physical attacks to the Pokémon lower its Defense stat but sharply raise its Speed stat.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's Defense stat is lowered when it takes damage from physical moves, but its Speed stat is sharply boosted.",
            },
        ],
    },
    'heavy-metal': {
        slug: 'heavy-metal',
        name: 'Heavy Metal',
        id: 134,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Doubles the Pokémon’s weight.',
            },
            {
                fromGeneration: 6,
                effect: 'Doubles the Pokémon’s weight.',
            },
            {
                fromGeneration: 7,
                effect: 'Doubles the Pokémon’s weight.',
            },
            {
                fromGeneration: 8,
                effect: 'Doubles the Pokémon’s weight.',
            },
            {
                fromGeneration: 9,
                effect: "Doubles the Pokémon's weight.",
            },
        ],
    },
    'light-metal': {
        slug: 'light-metal',
        name: 'Light Metal',
        id: 135,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Halves the Pokémon’s weight.',
            },
            {
                fromGeneration: 6,
                effect: 'Halves the Pokémon’s weight.',
            },
            {
                fromGeneration: 7,
                effect: 'Halves the Pokémon’s weight.',
            },
            {
                fromGeneration: 8,
                effect: 'Halves the Pokémon’s weight.',
            },
            {
                fromGeneration: 9,
                effect: "Halves the Pokémon's weight.",
            },
        ],
    },
    multiscale: {
        slug: 'multiscale',
        name: 'Multiscale',
        id: 136,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Reduces damage when HP is full.',
            },
            {
                fromGeneration: 6,
                effect: 'Reduces damage the Pokémon takes when its HP is full.',
            },
            {
                fromGeneration: 7,
                effect: 'Reduces the amount of damage the Pokémon takes when its HP is full.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the amount of damage the Pokémon takes while its HP is full.',
            },
            {
                fromGeneration: 9,
                effect: 'Reduces the amount of damage the Pokémon takes while its HP is full.',
            },
        ],
    },
    'toxic-boost': {
        slug: 'toxic-boost',
        name: 'Toxic Boost',
        id: 137,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Powers up physical attacks when poisoned.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up physical attacks when the Pokémon is poisoned.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up physical attacks when the Pokémon is poisoned.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up physical attacks when the Pokémon is poisoned.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up physical moves when the Pokémon is poisoned.',
            },
        ],
    },
    'flare-boost': {
        slug: 'flare-boost',
        name: 'Flare Boost',
        id: 138,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Powers up special attacks when burned.',
            },
            {
                fromGeneration: 6,
                effect: 'Powers up special attacks when the Pokémon is burned.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up special attacks when the Pokémon is burned.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up special attacks when the Pokémon is burned.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up special moves when the Pokémon is burned.',
            },
        ],
    },
    harvest: {
        slug: 'harvest',
        name: 'Harvest',
        id: 139,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'May create another Berry after one is used.',
            },
            {
                fromGeneration: 6,
                effect: 'May create another Berry after one is used.',
            },
            {
                fromGeneration: 7,
                effect: 'May create another Berry after one is used.',
            },
            {
                fromGeneration: 8,
                effect: 'May create another Berry after one is used.',
            },
            {
                fromGeneration: 9,
                effect: 'May create another Berry after one is used.',
            },
        ],
    },
    telepathy: {
        slug: 'telepathy',
        name: 'Telepathy',
        id: 140,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Anticipates an ally’s attack and dodges it.',
            },
            {
                fromGeneration: 6,
                effect: 'Anticipates an ally’s attack and dodges it.',
            },
            {
                fromGeneration: 7,
                effect: 'Anticipates an ally’s attack and dodges it.',
            },
            {
                fromGeneration: 8,
                effect: 'Anticipates an ally’s attack and dodges it.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon anticipates and dodges the attacks of its allies.',
            },
        ],
    },
    moody: {
        slug: 'moody',
        name: 'Moody',
        id: 141,
        introducedInGeneration: 5,
        isDangerous: true,
        dangerousFromGeneration: 1,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Raises one stat and lowers another.',
            },
            {
                fromGeneration: 6,
                effect: 'Raises one stat and lowers another.',
            },
            {
                fromGeneration: 7,
                effect: 'Raises one stat sharply and lowers another every turn.',
            },
            {
                fromGeneration: 8,
                effect: 'Raises one stat sharply and lowers another every turn.',
            },
            {
                fromGeneration: 9,
                effect: "Every turn, one of the Pokémon's stats will be boosted sharply but another stat will be lowered.",
            },
        ],
    },
    overcoat: {
        slug: 'overcoat',
        name: 'Overcoat',
        id: 142,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Protects the Pokémon from damage from weather.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from things like sand, hail, and powder.',
            },
            {
                fromGeneration: 7,
                effect: 'Protects the Pokémon from things like sand, hail, and powder.',
            },
            {
                fromGeneration: 8,
                effect: 'Protects the Pokémon from things like sand, hail, and powder.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon takes no damage from sandstorms. It is also protected from the effects of powders and spores.',
            },
        ],
    },
    'poison-touch': {
        slug: 'poison-touch',
        name: 'Poison Touch',
        id: 143,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'May poison targets when a Pokémon makes contact.',
            },
            {
                fromGeneration: 6,
                effect: 'May poison a target when the Pokémon makes contact.',
            },
            {
                fromGeneration: 7,
                effect: 'May poison a target when the Pokémon makes contact.',
            },
            {
                fromGeneration: 8,
                effect: 'May poison a target when the Pokémon makes contact.',
            },
            {
                fromGeneration: 9,
                effect: 'May poison a target when the Pokémon makes contact.',
            },
        ],
    },
    regenerator: {
        slug: 'regenerator',
        name: 'Regenerator',
        id: 144,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Restores a little HP when withdrawn from battle.',
            },
            {
                fromGeneration: 6,
                effect: 'Restores a little HP when withdrawn from battle.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores a little HP when withdrawn from battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores a little HP when withdrawn from battle.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon has a little of its HP restored when withdrawn from battle.',
            },
        ],
    },
    'big-pecks': {
        slug: 'big-pecks',
        name: 'Big Pecks',
        id: 145,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Protects the Pokémon from Defense-lowering attacks.',
            },
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from Defense-lowering attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'Protects the Pokémon from Defense-lowering effects.',
            },
            {
                fromGeneration: 8,
                effect: 'Protects the Pokémon from Defense-lowering effects.',
            },
            {
                fromGeneration: 9,
                effect: 'Prevents the Pokémon from having its Defense stat lowered.',
            },
        ],
    },
    'sand-rush': {
        slug: 'sand-rush',
        name: 'Sand Rush',
        id: 146,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts the Pokémon’s Speed in a sandstorm.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Pokémon’s Speed stat in a sandstorm.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Speed stat in a sandstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Speed stat in a sandstorm.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Speed stat in a sandstorm.",
            },
        ],
    },
    'wonder-skin': {
        slug: 'wonder-skin',
        name: 'Wonder Skin',
        id: 147,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Makes status-changing moves more likely to miss.',
            },
            {
                fromGeneration: 6,
                effect: 'Makes status moves more likely to miss.',
            },
            {
                fromGeneration: 7,
                effect: 'Makes status moves more likely to miss.',
            },
            {
                fromGeneration: 8,
                effect: 'Makes status moves more likely to miss.',
            },
            {
                fromGeneration: 9,
                effect: 'Makes status moves more likely to miss the Pokémon.',
            },
        ],
    },
    analytic: {
        slug: 'analytic',
        name: 'Analytic',
        id: 148,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts move power when the Pokémon moves last.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts move power when the Pokémon moves after the target.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts move power when the Pokémon moves last.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts move power when the Pokémon moves last.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the power of the Pokémon's move if it is the last to act that turn.",
            },
        ],
    },
    illusion: {
        slug: 'illusion',
        name: 'Illusion',
        id: 149,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Comes out disguised as the Pokémon in back.',
            },
            {
                fromGeneration: 6,
                effect: 'Comes out disguised as the Pokémon in the party’s last spot.',
            },
            {
                fromGeneration: 7,
                effect: 'Comes out disguised as the Pokémon in the party’s last spot.',
            },
            {
                fromGeneration: 8,
                effect: 'Comes out disguised as the Pokémon in the party’s last spot.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon fools opponents by entering battle disguised as the last Pokémon in its Trainer's party.",
            },
        ],
    },
    imposter: {
        slug: 'imposter',
        name: 'Imposter',
        id: 150,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'It transforms itself into the Pokémon it is facing.',
            },
            {
                fromGeneration: 6,
                effect: 'The Pokémon transforms itself into the Pokémon it’s facing.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon transforms itself into the Pokémon it’s facing.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon transforms itself into the Pokémon it’s facing.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon transforms itself into the Pokémon it's facing.",
            },
        ],
    },
    infiltrator: {
        slug: 'infiltrator',
        name: 'Infiltrator',
        id: 151,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Passes through the foe’s barrier and strikes.',
            },
            {
                fromGeneration: 6,
                effect: 'Passes through the opposing Pokémon’s barrier and strikes.',
            },
            {
                fromGeneration: 7,
                effect: 'Passes through the opposing Pokémon’s barrier, substitute, and the like and strikes.',
            },
            {
                fromGeneration: 8,
                effect: 'Passes through the opposing Pokémon’s barrier, substitute, and the like and strikes.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's moves are unaffected by the target's barriers, substitutes, and the like.",
            },
        ],
    },
    mummy: {
        slug: 'mummy',
        name: 'Mummy',
        id: 152,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Contact with this Pokémon spreads this Ability.',
            },
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon spreads this Ability.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon changes the attacker’s Ability to Mummy.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon changes the attacker’s Ability to Mummy.',
            },
        ],
    },
    moxie: {
        slug: 'moxie',
        name: 'Moxie',
        id: 153,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts Attack after knocking out any Pokémon.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Attack stat after knocking out any Pokémon.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon shows moxie, and that boosts the Attack stat after knocking out any Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon shows moxie, and that boosts the Attack stat after knocking out any Pokémon.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon knocks out a target, it shows moxie, which boosts its Attack stat.',
            },
        ],
    },
    justified: {
        slug: 'justified',
        name: 'Justified',
        id: 154,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Raises Attack when hit by a Dark-type move.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Attack stat when it’s hit by a Dark-type move.',
            },
            {
                fromGeneration: 7,
                effect: 'Being hit by a Dark-type move boosts the Attack stat of the Pokémon, for justice.',
            },
            {
                fromGeneration: 8,
                effect: 'Being hit by a Dark-type move boosts the Attack stat of the Pokémon, for justice.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon is hit by a Dark-type attack, its Attack stat is boosted by its sense of justice.',
            },
        ],
    },
    rattled: {
        slug: 'rattled',
        name: 'Rattled',
        id: 155,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Some move types scare it and boost its Speed.',
            },
            {
                fromGeneration: 6,
                effect: 'Some move types scare it and boost its Speed stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Dark-, Ghost-, and Bug-type moves scare the Pokémon and boost its Speed stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Dark-, Ghost-, and Bug-type moves scare the Pokémon and boost its Speed stat.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon gets scared when hit by a Dark-, Ghost-, or Bug-type attack or if intimidated, which boosts its Speed stat.',
            },
        ],
    },
    'magic-bounce': {
        slug: 'magic-bounce',
        name: 'Magic Bounce',
        id: 156,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Reflects status-changing moves.',
            },
            {
                fromGeneration: 6,
                effect: 'Reflects status moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Reflects status moves, instead of getting hit by them.',
            },
            {
                fromGeneration: 8,
                effect: 'Reflects status moves instead of getting hit by them.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon reflects status moves instead of getting hit by them.',
            },
        ],
    },
    'sap-sipper': {
        slug: 'sap-sipper',
        name: 'Sap Sipper',
        id: 157,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts Attack when hit by a Grass-type move.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the Attack stat when hit by a Grass-type move.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Attack stat if hit by a Grass-type move, instead of taking damage.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Attack stat if hit by a Grass-type move instead of taking damage.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon takes no damage when hit by Grass-type moves. Instead, its Attack stat is boosted.',
            },
        ],
    },
    prankster: {
        slug: 'prankster',
        name: 'Prankster',
        id: 158,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Gives priority to a status move.',
            },
            {
                fromGeneration: 6,
                effect: 'Gives priority to a status move.',
            },
            {
                fromGeneration: 7,
                effect: 'Gives priority to a status move.',
            },
            {
                fromGeneration: 8,
                effect: 'Gives priority to a status move.',
            },
            {
                fromGeneration: 9,
                effect: "Gives priority to the Pokémon's status moves.",
            },
        ],
    },
    'sand-force': {
        slug: 'sand-force',
        name: 'Sand Force',
        id: 159,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts certain moves’ power in a sandstorm.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts certain moves’ power in a sandstorm.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the power of Rock-, Ground-, and Steel-type moves in a sandstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the power of Rock-, Ground-, and Steel-type moves in a sandstorm.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the power of Rock-, Ground-, and Steel-type moves in a sandstorm. ',
            },
        ],
    },
    'iron-barbs': {
        slug: 'iron-barbs',
        name: 'Iron Barbs',
        id: 160,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Inflicts damage to the Pokémon on contact.',
            },
            {
                fromGeneration: 6,
                effect: 'Inflicts damage to the attacker on contact.',
            },
            {
                fromGeneration: 7,
                effect: 'Inflicts damage to the attacker on contact with iron barbs.',
            },
            {
                fromGeneration: 8,
                effect: 'Inflicts damage on the attacker upon contact with iron barbs.',
            },
        ],
    },
    'zen-mode': {
        slug: 'zen-mode',
        name: 'Zen Mode',
        id: 161,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Changes the Pokémon’s shape when HP is halved.',
            },
            {
                fromGeneration: 6,
                effect: 'Changes the Pokémon’s shape when HP is half or less.',
            },
            {
                fromGeneration: 7,
                effect: 'Changes the Pokémon’s shape when HP is half or less.',
            },
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s shape when HP is half or less.',
            },
        ],
    },
    'victory-star': {
        slug: 'victory-star',
        name: 'Victory Star',
        id: 162,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Boosts the accuracy of its allies and itself.',
            },
            {
                fromGeneration: 6,
                effect: 'Boosts the accuracy of its allies and itself.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the accuracy of its allies and itself.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the accuracy of its allies and itself.',
            },
        ],
    },
    turboblaze: {
        slug: 'turboblaze',
        name: 'Turboblaze',
        id: 163,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Moves can be used regardless of Abilities.',
            },
            {
                fromGeneration: 6,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 7,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 8,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's moves are unimpeded by the Ability of the target.",
            },
        ],
    },
    teravolt: {
        slug: 'teravolt',
        name: 'Teravolt',
        id: 164,
        introducedInGeneration: 5,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 5,
                effect: 'Moves can be used regardless of Abilities.',
            },
            {
                fromGeneration: 6,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 7,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 8,
                effect: 'Moves can be used on the target regardless of its Abilities.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's moves are unimpeded by the Ability of the target.",
            },
        ],
    },
    'aroma-veil': {
        slug: 'aroma-veil',
        name: 'Aroma Veil',
        id: 165,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Protects allies from attacks that limit their move choices.',
            },
            {
                fromGeneration: 7,
                effect: 'Protects itself and its allies from attacks that limit their move choices.',
            },
            {
                fromGeneration: 8,
                effect: 'Protects itself and its allies from attacks that limit their move choices.',
            },
            {
                fromGeneration: 9,
                effect: 'Protects the Pokémon and its allies from effects that prevent the use of moves.',
            },
        ],
    },
    'flower-veil': {
        slug: 'flower-veil',
        name: 'Flower Veil',
        id: 166,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Prevents lowering of ally Grass-type Pokémon’s stats.',
            },
            {
                fromGeneration: 7,
                effect: 'Ally Grass-type Pokémon are protected from status conditions and the lowering of their stats.',
            },
            {
                fromGeneration: 8,
                effect: 'Ally Grass-type Pokémon are protected from status conditions and the lowering of their stats.',
            },
            {
                fromGeneration: 9,
                effect: 'Ally Grass-type Pokémon are protected from status conditions and the lowering of their stats.',
            },
        ],
    },
    'cheek-pouch': {
        slug: 'cheek-pouch',
        name: 'Cheek Pouch',
        id: 167,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Restores HP as well when the Pokémon eats a Berry.',
            },
            {
                fromGeneration: 7,
                effect: 'Restores HP as well when the Pokémon eats a Berry.',
            },
            {
                fromGeneration: 8,
                effect: 'Restores HP as well when the Pokémon eats a Berry.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's HP is restored when it eats any Berry, in addition to the Berry's usual effect.",
            },
        ],
    },
    protean: {
        slug: 'protean',
        name: 'Protean',
        id: 168,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Changes the Pokémon’s type to the type of the move it’s using.',
            },
            {
                fromGeneration: 7,
                effect: 'Changes the Pokémon’s type to the type of the move it’s about to use.',
            },
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s type to the type of the move it’s about to use.',
            },
            {
                fromGeneration: 9,
                effect: "Changes the Pokémon's type to the type of the move it's about to use. This works only once each time the Pokémon enters battle.",
            },
        ],
    },
    'fur-coat': {
        slug: 'fur-coat',
        name: 'Fur Coat',
        id: 169,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Halves damage from physical moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Halves the damage from physical moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Halves the damage from physical moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Halves the damage from physical moves.',
            },
        ],
    },
    magician: {
        slug: 'magician',
        name: 'Magician',
        id: 170,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'The Pokémon steals the held item of a Pokémon it hits with a move.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon steals the held item of a Pokémon it hits with a move.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon steals the held item of a Pokémon it hits with a move.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon steals the held item from any target it hits with a move.',
            },
        ],
    },
    bulletproof: {
        slug: 'bulletproof',
        name: 'Bulletproof',
        id: 171,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Protects the Pokémon from some ball and bomb moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Protects the Pokémon from some ball and bomb moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Protects the Pokémon from some ball and bomb moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Protects the Pokémon from ball and bomb moves.',
            },
        ],
    },
    competitive: {
        slug: 'competitive',
        name: 'Competitive',
        id: 172,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Boosts the Sp. Atk stat when a stat is lowered.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Sp. Atk stat sharply when a stat is lowered.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Sp. Atk stat sharply when a stat is lowered.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Sp. Atk stat sharply when its stats are lowered by an opposing Pokémon.",
            },
        ],
    },
    'strong-jaw': {
        slug: 'strong-jaw',
        name: 'Strong Jaw',
        id: 173,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'The Pokémon’s strong jaw gives it tremendous biting power.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s strong jaw boosts the power of its biting moves.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s strong jaw boosts the power of its biting moves.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's strong jaw boosts the power of its biting moves.",
            },
        ],
    },
    refrigerate: {
        slug: 'refrigerate',
        name: 'Refrigerate',
        id: 174,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Normal-type moves become Ice-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Normal-type moves become Ice-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 8,
                effect: 'Normal-type moves become Ice-type moves. The power of those moves is boosted a little.',
            },
        ],
    },
    'sweet-veil': {
        slug: 'sweet-veil',
        name: 'Sweet Veil',
        id: 175,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Prevents itself and ally Pokémon from falling asleep.',
            },
            {
                fromGeneration: 7,
                effect: 'Prevents itself and ally Pokémon from falling asleep.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents itself and ally Pokémon from falling asleep.',
            },
            {
                fromGeneration: 9,
                effect: 'Prevents the Pokémon and its allies from falling asleep.',
            },
        ],
    },
    'stance-change': {
        slug: 'stance-change',
        name: 'Stance Change',
        id: 176,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'The Pokémon changes form depending on how it battles.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon changes its form to Blade Forme when it uses an attack move, and changes to Shield Forme when it uses King’s Shield.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon changes its form to Blade Forme when it uses an attack move and changes to Shield Forme when it uses King’s Shield.',
            },
        ],
    },
    'gale-wings': {
        slug: 'gale-wings',
        name: 'Gale Wings',
        id: 177,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Gives priority to Flying-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Gives priority to Flying-type moves when the Pokémon’s HP is full.',
            },
            {
                fromGeneration: 8,
                effect: 'Gives priority to Flying-type moves when the Pokémon’s HP is full.',
            },
            {
                fromGeneration: 9,
                effect: "Gives priority to the Pokémon's Flying-type moves while its HP is full.",
            },
        ],
    },
    'mega-launcher': {
        slug: 'mega-launcher',
        name: 'Mega Launcher',
        id: 178,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Powers up aura and pulse moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up aura and pulse moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up aura and pulse moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up pulse moves.',
            },
        ],
    },
    'grass-pelt': {
        slug: 'grass-pelt',
        name: 'Grass Pelt',
        id: 179,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Boosts the Defense stat in Grassy Terrain.',
            },
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Defense stat in Grassy Terrain.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Defense stat on Grassy Terrain.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Defense stat on Grassy Terrain.",
            },
        ],
    },
    symbiosis: {
        slug: 'symbiosis',
        name: 'Symbiosis',
        id: 180,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'The Pokémon can pass an item to an ally.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon passes its item to an ally that has used up an item.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon passes its item to an ally that has used up an item.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon passes its held item to an ally that has used up an item.',
            },
        ],
    },
    'tough-claws': {
        slug: 'tough-claws',
        name: 'Tough Claws',
        id: 181,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Powers up moves that make direct contact.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up moves that make direct contact.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up moves that make direct contact.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up moves that make direct contact.',
            },
        ],
    },
    pixilate: {
        slug: 'pixilate',
        name: 'Pixilate',
        id: 182,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Normal-type moves become Fairy-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Normal-type moves become Fairy-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 8,
                effect: 'Normal-type moves become Fairy-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 9,
                effect: 'Normal-type moves become Fairy-type moves. The power of those moves is boosted a little.',
            },
        ],
    },
    gooey: {
        slug: 'gooey',
        name: 'Gooey',
        id: 183,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Contact with the Pokémon lowers the attacker’s Speed stat.',
            },
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon lowers the attacker’s Speed stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon lowers the attacker’s Speed stat.',
            },
            {
                fromGeneration: 9,
                effect: "Contact with the Pokémon lowers the attacker's Speed stat.",
            },
        ],
    },
    aerilate: {
        slug: 'aerilate',
        name: 'Aerilate',
        id: 184,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Normal-type moves become Flying-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Normal-type moves become Flying-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 8,
                effect: 'Normal-type moves become Flying-type moves. The power of those moves is boosted a little.',
            },
        ],
    },
    'parental-bond': {
        slug: 'parental-bond',
        name: 'Parental Bond',
        id: 185,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Parent and child attack together.',
            },
            {
                fromGeneration: 7,
                effect: 'Parent and child each attacks.',
            },
            {
                fromGeneration: 8,
                effect: 'Parent and child each attacks.',
            },
        ],
    },
    'dark-aura': {
        slug: 'dark-aura',
        name: 'Dark Aura',
        id: 186,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Powers up each Pokémon’s Dark-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up each Pokémon’s Dark-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up each Pokémon’s Dark-type moves.',
            },
        ],
    },
    'fairy-aura': {
        slug: 'fairy-aura',
        name: 'Fairy Aura',
        id: 187,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Powers up each Pokémon’s Fairy-type moves.',
            },
            {
                fromGeneration: 7,
                effect: 'Powers up each Pokémon’s Fairy-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up each Pokémon’s Fairy-type moves.',
            },
        ],
    },
    'aura-break': {
        slug: 'aura-break',
        name: 'Aura Break',
        id: 188,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'The effects of “Aura” Abilities are reversed.',
            },
            {
                fromGeneration: 7,
                effect: 'The effects of “Aura” Abilities are reversed to lower the power of affected moves.',
            },
            {
                fromGeneration: 8,
                effect: 'The effects of “Aura” Abilities are reversed to lower the power of affected moves.',
            },
        ],
    },
    'primordial-sea': {
        slug: 'primordial-sea',
        name: 'Primordial Sea',
        id: 189,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Affects weather and nullifies any Fire-type attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon changes the weather to nullify Fire-type attacks.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon changes the weather to nullify Fire-type attacks.',
            },
        ],
    },
    'desolate-land': {
        slug: 'desolate-land',
        name: 'Desolate Land',
        id: 190,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Affects weather and nullifies any Water-type attacks.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon changes the weather to nullify Water-type attacks.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon changes the weather to nullify Water-type attacks.',
            },
        ],
    },
    'delta-stream': {
        slug: 'delta-stream',
        name: 'Delta Stream',
        id: 191,
        introducedInGeneration: 6,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 6,
                effect: 'Affects weather and eliminates all of the Flying type’s weaknesses.',
            },
            {
                fromGeneration: 7,
                effect: 'The Pokémon changes the weather to eliminate all of the Flying type’s weaknesses.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon changes the weather to eliminate all of the Flying type’s weaknesses.',
            },
        ],
    },
    stamina: {
        slug: 'stamina',
        name: 'Stamina',
        id: 192,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Boosts the Defense stat when hit by an attack.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Defense stat when hit by an attack.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Defense stat when the Pokémon is hit by an attack.',
            },
        ],
    },
    'wimp-out': {
        slug: 'wimp-out',
        name: 'Wimp Out',
        id: 193,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon cowardly switches out when its HP becomes half or less.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon cowardly switches out when its HP becomes half or less.',
            },
        ],
    },
    'emergency-exit': {
        slug: 'emergency-exit',
        name: 'Emergency Exit',
        id: 194,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon, sensing danger, switches out when its HP becomes half or less.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon, sensing danger, switches out when its HP becomes half or less.',
            },
        ],
    },
    'water-compaction': {
        slug: 'water-compaction',
        name: 'Water Compaction',
        id: 195,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Defense stat sharply when hit by a Water-type move.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Defense stat sharply when hit by a Water-type move.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Defense stat sharply when the Pokémon is hit by a Water-type move.',
            },
        ],
    },
    merciless: {
        slug: 'merciless',
        name: 'Merciless',
        id: 196,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon’s attacks become critical hits if the target is poisoned.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s attacks become critical hits if the target is poisoned.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's attacks become critical hits if the target is poisoned.",
            },
        ],
    },
    'shields-down': {
        slug: 'shields-down',
        name: 'Shields Down',
        id: 197,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'When its HP becomes half or less, the Pokémon’s shell breaks and it becomes aggressive.',
            },
            {
                fromGeneration: 8,
                effect: 'When its HP becomes half or less, the Pokémon’s shell breaks and it becomes aggressive.',
            },
            {
                fromGeneration: 9,
                effect: "When its HP drops to half or less, the Pokémon's shell breaks and it becomes aggressive.",
            },
        ],
    },
    stakeout: {
        slug: 'stakeout',
        name: 'Stakeout',
        id: 198,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Doubles the damage dealt to the target’s replacement if the target switches out.',
            },
            {
                fromGeneration: 8,
                effect: 'Doubles the damage dealt to the target’s replacement if the target switches out.',
            },
            {
                fromGeneration: 9,
                effect: 'Doubles the damage dealt to a target that has just switched into battle.',
            },
        ],
    },
    'water-bubble': {
        slug: 'water-bubble',
        name: 'Water Bubble',
        id: 199,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Lowers the power of Fire-type moves done to the Pokémon and prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 8,
                effect: 'Lowers the power of Fire-type moves done to the Pokémon and prevents the Pokémon from getting a burn.',
            },
            {
                fromGeneration: 9,
                effect: 'Lowers the power of Fire-type moves that hit the Pokémon and prevents it from being burned.',
            },
        ],
    },
    steelworker: {
        slug: 'steelworker',
        name: 'Steelworker',
        id: 200,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Powers up Steel-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up Steel-type moves.',
            },
        ],
    },
    berserk: {
        slug: 'berserk',
        name: 'Berserk',
        id: 201,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Sp. Atk stat when it takes a hit that causes its HP to become half or less.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Sp. Atk stat when it takes a hit that causes its HP to become half or less.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Sp. Atk stat when it takes a hit that causes its HP to drop to half or less.",
            },
        ],
    },
    'slush-rush': {
        slug: 'slush-rush',
        name: 'Slush Rush',
        id: 202,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Boosts the Pokémon’s Speed stat in a hailstorm.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Speed stat in a hailstorm.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Speed stat in snow.",
            },
        ],
    },
    'long-reach': {
        slug: 'long-reach',
        name: 'Long Reach',
        id: 203,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon uses its moves without making contact with the target.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon uses its moves without making contact with the target.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon uses its moves without making contact with the target.',
            },
        ],
    },
    'liquid-voice': {
        slug: 'liquid-voice',
        name: 'Liquid Voice',
        id: 204,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'All sound-based moves become Water-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'All sound-based moves become Water-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Sound-based moves become Water-type moves.',
            },
        ],
    },
    triage: {
        slug: 'triage',
        name: 'Triage',
        id: 205,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Gives priority to a healing move.',
            },
            {
                fromGeneration: 8,
                effect: 'Gives priority to a healing move.',
            },
            {
                fromGeneration: 9,
                effect: "Gives priority to the Pokémon's healing moves.",
            },
        ],
    },
    galvanize: {
        slug: 'galvanize',
        name: 'Galvanize',
        id: 206,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Normal-type moves become Electric-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 8,
                effect: 'Normal-type moves become Electric-type moves. The power of those moves is boosted a little.',
            },
            {
                fromGeneration: 9,
                effect: 'Normal-type moves become Electric-type moves. The power of those moves is boosted a little.',
            },
        ],
    },
    'surge-surfer': {
        slug: 'surge-surfer',
        name: 'Surge Surfer',
        id: 207,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Doubles the Pokémon’s Speed stat on Electric Terrain.',
            },
            {
                fromGeneration: 8,
                effect: 'Doubles the Pokémon’s Speed stat on Electric Terrain.',
            },
            {
                fromGeneration: 9,
                effect: "Doubles the Pokémon's Speed stat on Electric Terrain.",
            },
        ],
    },
    schooling: {
        slug: 'schooling',
        name: 'Schooling',
        id: 208,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'When it has a lot of HP, the Pokémon forms a powerful school. It stops schooling when its HP is low.',
            },
            {
                fromGeneration: 8,
                effect: 'When it has a lot of HP, the Pokémon forms a powerful school. It stops schooling when its HP is low.',
            },
        ],
    },
    disguise: {
        slug: 'disguise',
        name: 'Disguise',
        id: 209,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Once per battle, the shroud that covers the Pokémon can protect it from an attack.',
            },
            {
                fromGeneration: 8,
                effect: 'Once per battle, the shroud that covers the Pokémon can protect it from an attack.',
            },
            {
                fromGeneration: 9,
                effect: 'Once per battle, the shroud that covers the Pokémon can protect it from an attack.',
            },
        ],
    },
    'battle-bond': {
        slug: 'battle-bond',
        name: 'Battle Bond',
        id: 210,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Defeating an opposing Pokémon strengthens the Pokémon’s bond with its Trainer, and it becomes Ash-Greninja. Water Shuriken gets more powerful.',
            },
            {
                fromGeneration: 8,
                effect: 'Defeating an opposing Pokémon strengthens the Pokémon’s bond with its Trainer, and it becomes Ash-Greninja. Water Shuriken gets more powerful.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon knocks out a target, its bond with its Trainer is strengthened, and its Attack, Sp. Atk, and Speed stats are boosted.',
            },
        ],
    },
    'power-construct': {
        slug: 'power-construct',
        name: 'Power Construct',
        id: 211,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Other Cells gather to aid when its HP becomes half or less. Then the Pokémon changes its form to Complete Forme.',
            },
            {
                fromGeneration: 8,
                effect: 'Other Cells gather to aid when its HP becomes half or less. Then the Pokémon changes its form to Complete Forme.',
            },
        ],
    },
    corrosion: {
        slug: 'corrosion',
        name: 'Corrosion',
        id: 212,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon can poison the target even if it’s a Steel or Poison type.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon can poison the target even if it’s a Steel or Poison type.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon can poison the target even if it's a Steel or Poison type.",
            },
        ],
    },
    comatose: {
        slug: 'comatose',
        name: 'Comatose',
        id: 213,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'It’s always drowsing and will never wake up. It can attack without waking up.',
            },
            {
                fromGeneration: 8,
                effect: 'It’s always drowsing and will never wake up. It can attack without waking up.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is always drowsing and will never wake up. It can attack while in its sleeping state.',
            },
        ],
    },
    'queenly-majesty': {
        slug: 'queenly-majesty',
        name: 'Queenly Majesty',
        id: 214,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Its majesty pressures the opposing Pokémon, making it unable to attack using priority moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Its majesty pressures the opposing Pokémon, making it unable to attack using priority moves.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's majesty pressures opponents and makes them unable to use priority moves against the Pokémon or its allies.",
            },
        ],
    },
    'innards-out': {
        slug: 'innards-out',
        name: 'Innards Out',
        id: 215,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Damages the attacker landing the finishing hit by the amount equal to its last HP.',
            },
            {
                fromGeneration: 8,
                effect: 'Damages the attacker landing the finishing hit by the amount equal to its last HP.',
            },
        ],
    },
    dancer: {
        slug: 'dancer',
        name: 'Dancer',
        id: 216,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'When another Pokémon uses a dance move, it can use a dance move following it regardless of its Speed.',
            },
            {
                fromGeneration: 8,
                effect: 'When another Pokémon uses a dance move, it can use a dance move following it regardless of its Speed.',
            },
            {
                fromGeneration: 9,
                effect: 'Whenever a dance move is used in battle, the Pokémon will copy the user to immediately perform that dance move itself.',
            },
        ],
    },
    battery: {
        slug: 'battery',
        name: 'Battery',
        id: 217,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Powers up ally Pokémon’s special moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up ally Pokémon’s special moves.',
            },
            {
                fromGeneration: 9,
                effect: "Powers up ally Pokémon's special moves.",
            },
        ],
    },
    fluffy: {
        slug: 'fluffy',
        name: 'Fluffy',
        id: 218,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Halves the damage taken from moves that make direct contact, but doubles that of Fire-type moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Halves the damage taken from moves that make direct contact, but doubles that of Fire-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Halves the damage taken from moves that make direct contact, but doubles that of Fire-type moves.',
            },
        ],
    },
    dazzling: {
        slug: 'dazzling',
        name: 'Dazzling',
        id: 219,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Surprises the opposing Pokémon, making it unable to attack using priority moves.',
            },
            {
                fromGeneration: 8,
                effect: 'Surprises the opposing Pokémon, making it unable to attack using priority moves.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon dazzles its opponents, making them unable to use priority moves against the Pokémon or its allies.',
            },
        ],
    },
    'soul-heart': {
        slug: 'soul-heart',
        name: 'Soul Heart',
        id: 220,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Boosts its Sp. Atk stat every time a Pokémon faints.',
            },
            {
                fromGeneration: 8,
                effect: 'Boosts its Sp. Atk stat every time a Pokémon faints.',
            },
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Sp. Atk stat every time another Pokémon faints.",
            },
        ],
    },
    'tangling-hair': {
        slug: 'tangling-hair',
        name: 'Tangling Hair',
        id: 221,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Contact with the Pokémon lowers the attacker’s Speed stat.',
            },
            {
                fromGeneration: 8,
                effect: 'Contact with the Pokémon lowers the attacker’s Speed stat.',
            },
            {
                fromGeneration: 9,
                effect: "Contact with the Pokémon lowers the attacker's Speed stat.",
            },
        ],
    },
    receiver: {
        slug: 'receiver',
        name: 'Receiver',
        id: 222,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
        ],
    },
    'power-of-alchemy': {
        slug: 'power-of-alchemy',
        name: 'Power Of Alchemy',
        id: 223,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon copies the Ability of a defeated ally.',
            },
        ],
    },
    'beast-boost': {
        slug: 'beast-boost',
        name: 'Beast Boost',
        id: 224,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'The Pokémon boosts its most proficient stat each time it knocks out a Pokémon.',
            },
            {
                fromGeneration: 8,
                effect: 'The Pokémon boosts its most proficient stat each time it knocks out a Pokémon.',
            },
        ],
    },
    'rks-system': {
        slug: 'rks-system',
        name: 'Rks System',
        id: 225,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Changes the Pokémon’s type to match the memory disc it holds.',
            },
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s type to match the memory disc it holds.',
            },
        ],
    },
    'electric-surge': {
        slug: 'electric-surge',
        name: 'Electric Surge',
        id: 226,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Turns the ground into Electric Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Turns the ground into Electric Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Electric Terrain when the Pokémon enters a battle.',
            },
        ],
    },
    'psychic-surge': {
        slug: 'psychic-surge',
        name: 'Psychic Surge',
        id: 227,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Turns the ground into Psychic Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Turns the ground into Psychic Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Psychic Terrain when the Pokémon enters a battle.',
            },
        ],
    },
    'misty-surge': {
        slug: 'misty-surge',
        name: 'Misty Surge',
        id: 228,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Turns the ground into Misty Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Turns the ground into Misty Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Misty Terrain when the Pokémon enters a battle.',
            },
        ],
    },
    'grassy-surge': {
        slug: 'grassy-surge',
        name: 'Grassy Surge',
        id: 229,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Turns the ground into Grassy Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 8,
                effect: 'Turns the ground into Grassy Terrain when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Grassy Terrain when the Pokémon enters a battle.',
            },
        ],
    },
    'full-metal-body': {
        slug: 'full-metal-body',
        name: 'Full Metal Body',
        id: 230,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Prevents other Pokémon’s moves or Abilities from lowering the Pokémon’s stats.',
            },
            {
                fromGeneration: 8,
                effect: 'Prevents other Pokémon’s moves or Abilities from lowering the Pokémon’s stats.',
            },
        ],
    },
    'shadow-shield': {
        slug: 'shadow-shield',
        name: 'Shadow Shield',
        id: 231,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Reduces the amount of damage the Pokémon takes while its HP is full.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the amount of damage the Pokémon takes while its HP is full.',
            },
        ],
    },
    'prism-armor': {
        slug: 'prism-armor',
        name: 'Prism Armor',
        id: 232,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
            {
                fromGeneration: 8,
                effect: 'Reduces the power of supereffective attacks taken.',
            },
        ],
    },
    neuroforce: {
        slug: 'neuroforce',
        name: 'Neuroforce',
        id: 233,
        introducedInGeneration: 7,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 7,
                effect: 'Powers up moves that are super effective.',
            },
            {
                fromGeneration: 8,
                effect: 'Powers up moves that are super effective.',
            },
        ],
    },
    'intrepid-sword': {
        slug: 'intrepid-sword',
        name: 'Intrepid Sword',
        id: 234,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Attack stat when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Pokémon’s Attack stat the first time the Pokémon enters a battle.',
            },
        ],
    },
    'dauntless-shield': {
        slug: 'dauntless-shield',
        name: 'Dauntless Shield',
        id: 235,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Defense stat when the Pokémon enters a battle.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Pokémon’s Defense stat the first time the Pokémon enters a battle.',
            },
        ],
    },
    libero: {
        slug: 'libero',
        name: 'Libero',
        id: 236,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s type to the type of the move it’s about to use.',
            },
            {
                fromGeneration: 9,
                effect: "Changes the Pokémon's type to the type of the move it's about to use. This works only once each time the Pokémon enters battle.",
            },
        ],
    },
    'ball-fetch': {
        slug: 'ball-fetch',
        name: 'Ball Fetch',
        id: 237,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'If the Pokémon is not holding an item, it will fetch the Poké Ball from the first failed throw of the battle.',
            },
        ],
    },
    'cotton-down': {
        slug: 'cotton-down',
        name: 'Cotton Down',
        id: 238,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon is hit by an attack, it scatters cotton fluff around and lowers the Speed stat of all Pokémon except itself.',
            },
        ],
    },
    'propeller-tail': {
        slug: 'propeller-tail',
        name: 'Propeller Tail',
        id: 239,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Ignores the effects of opposing Pokémon’s Abilities and moves that draw in moves.',
            },
            {
                fromGeneration: 9,
                effect: "Ignores the effects of opposing Pokémon's Abilities and moves that draw in moves.",
            },
        ],
    },
    'mirror-armor': {
        slug: 'mirror-armor',
        name: 'Mirror Armor',
        id: 240,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Bounces back only the stat-lowering effects that the Pokémon receives.',
            },
            {
                fromGeneration: 9,
                effect: 'Bounces back only the stat-lowering effects that the Pokémon receives.',
            },
        ],
    },
    'gulp-missile': {
        slug: 'gulp-missile',
        name: 'Gulp Missile',
        id: 241,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon uses Surf or Dive, it will come back with prey. When it takes damage, it will spit out the prey to attack.',
            },
        ],
    },
    stalwart: {
        slug: 'stalwart',
        name: 'Stalwart',
        id: 242,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Ignores the effects of opposing Pokémon’s Abilities and moves that draw in moves.',
            },
            {
                fromGeneration: 9,
                effect: "Ignores the effects of opposing Pokémon's Abilities and moves that draw in moves.",
            },
        ],
    },
    'steam-engine': {
        slug: 'steam-engine',
        name: 'Steam Engine',
        id: 243,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Speed stat drastically if hit by a Fire- or Water-type move.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the Speed stat drastically when the Pokémon is hit by a Fire- or Water-type move.',
            },
        ],
    },
    'punk-rock': {
        slug: 'punk-rock',
        name: 'Punk Rock',
        id: 244,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Boosts the power of sound-based moves. The Pokémon also takes half the damage from these kinds of moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Boosts the power of sound-based moves. The Pokémon also takes half the damage from these kinds of moves.',
            },
        ],
    },
    'sand-spit': {
        slug: 'sand-spit',
        name: 'Sand Spit',
        id: 245,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'The Pokémon creates a sandstorm when it’s hit by an attack.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon creates a sandstorm when it's hit by an attack.",
            },
        ],
    },
    'ice-scales': {
        slug: 'ice-scales',
        name: 'Ice Scales',
        id: 246,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'The Pokémon is protected by ice scales, which halve the damage taken from special moves.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon is protected by ice scales, which halve the damage taken from special moves.',
            },
        ],
    },
    ripen: {
        slug: 'ripen',
        name: 'Ripen',
        id: 247,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Ripens Berries and doubles their effect.',
            },
            {
                fromGeneration: 9,
                effect: 'Ripens Berries and doubles their effect.',
            },
        ],
    },
    'ice-face': {
        slug: 'ice-face',
        name: 'Ice Face',
        id: 248,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'The Pokémon’s ice head can take a physical attack as a substitute, but the attack also changes the Pokémon’s appearance. The ice will be restored when it hails.',
            },
            {
                fromGeneration: 9,
                effect: "The Pokémon's ice head can take a physical attack as a substitute, but the attack also changes the Pokémon's appearance. The ice will be restored when it snows.",
            },
        ],
    },
    'power-spot': {
        slug: 'power-spot',
        name: 'Power Spot',
        id: 249,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Just being next to the Pokémon powers up moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Just being next to the Pokémon powers up moves.',
            },
        ],
    },
    mimicry: {
        slug: 'mimicry',
        name: 'Mimicry',
        id: 250,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Changes the Pokémon’s type depending on the terrain.',
            },
        ],
    },
    'screen-cleaner': {
        slug: 'screen-cleaner',
        name: 'Screen Cleaner',
        id: 251,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon enters a battle, the effects of Light Screen, Reflect, and Aurora Veil are nullified for both opposing and ally Pokémon.',
            },
        ],
    },
    'steely-spirit': {
        slug: 'steely-spirit',
        name: 'Steely Spirit',
        id: 252,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Powers up ally Pokémon’s Steel-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up the Steel-type moves of the Pokémon and its allies.',
            },
        ],
    },
    'perish-body': {
        slug: 'perish-body',
        name: 'Perish Body',
        id: 253,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When hit by a move that makes direct contact, the Pokémon and the attacker will faint after three turns unless they switch out of battle.',
            },
        ],
    },
    'wandering-spirit': {
        slug: 'wandering-spirit',
        name: 'Wandering Spirit',
        id: 254,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'The Pokémon exchanges Abilities with a Pokémon that hits it with a move that makes direct contact.',
            },
        ],
    },
    'gorilla-tactics': {
        slug: 'gorilla-tactics',
        name: 'Gorilla Tactics',
        id: 255,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Boosts the Pokémon’s Attack stat but only allows the use of the first selected move.',
            },
        ],
    },
    'neutralizing-gas': {
        slug: 'neutralizing-gas',
        name: 'Neutralizing Gas',
        id: 256,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'If the Pokémon with Neutralizing Gas is in the battle, the effects of all Pokémon’s Abilities will be nullified or will not be triggered.',
            },
            {
                fromGeneration: 9,
                effect: "While the Pokémon is in the battle, the effects of all other Pokémon's Abilities will be nullified or will not be triggered.",
            },
        ],
    },
    'pastel-veil': {
        slug: 'pastel-veil',
        name: 'Pastel Veil',
        id: 257,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Protects the Pokémon and its ally Pokémon from being poisoned.',
            },
        ],
    },
    'hunger-switch': {
        slug: 'hunger-switch',
        name: 'Hunger Switch',
        id: 258,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'The Pokémon changes its form, alternating between its Full Belly Mode and Hangry Mode after the end of each turn.',
            },
            {
                fromGeneration: 9,
                effect: 'The Pokémon changes its form, alternating between its Full Belly Mode and Hangry Mode after the end of every turn.',
            },
        ],
    },
    'quick-draw': {
        slug: 'quick-draw',
        name: 'Quick Draw',
        id: 259,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Enables the Pokémon to move first occasionally.',
            },
            {
                fromGeneration: 9,
                effect: 'Enables the Pokémon to move first occasionally.',
            },
        ],
    },
    'unseen-fist': {
        slug: 'unseen-fist',
        name: 'Unseen Fist',
        id: 260,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'If the Pokémon uses moves that make direct contact, it can attack the target even if the target protects itself.',
            },
            {
                fromGeneration: 9,
                effect: 'If the Pokémon uses moves that make direct contact, it can attack the target even if the target protects itself.',
            },
        ],
    },
    'curious-medicine': {
        slug: 'curious-medicine',
        name: 'Curious Medicine',
        id: 261,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon enters a battle, it scatters medicine from its shell, which removes all stat changes from allies.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon enters a battle, it scatters medicine from its shell, which removes all stat changes from allies.',
            },
        ],
    },
    transistor: {
        slug: 'transistor',
        name: 'Transistor',
        id: 262,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Powers up Electric-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up Electric-type moves.',
            },
        ],
    },
    'dragons-maw': {
        slug: 'dragons-maw',
        name: 'Dragons Maw',
        id: 263,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'Powers up Dragon-type moves.',
            },
            {
                fromGeneration: 9,
                effect: 'Powers up Dragon-type moves.',
            },
        ],
    },
    'chilling-neigh': {
        slug: 'chilling-neigh',
        name: 'Chilling Neigh',
        id: 264,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon knocks out a target, it utters a chilling neigh, which boosts its Attack stat.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon knocks out a target, it utters a chilling neigh, which boosts its Attack stat.',
            },
        ],
    },
    'grim-neigh': {
        slug: 'grim-neigh',
        name: 'Grim Neigh',
        id: 265,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'When the Pokémon knocks out a target, it utters a terrifying neigh, which boosts its Sp. Atk stat.',
            },
            {
                fromGeneration: 9,
                effect: 'When the Pokémon knocks out a target, it utters a terrifying neigh, which boosts its Sp. Atk stat.',
            },
        ],
    },
    'as-one-glastrier': {
        slug: 'as-one-glastrier',
        name: 'As One Glastrier',
        id: 266,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'This Ability combines the effects of both Calyrex’s Unnerve Ability and Glastrier’s Chilling Neigh Ability.',
            },
            {
                fromGeneration: 9,
                effect: "This Ability combines the effects of both Calyrex's Unnerve Ability and Glastrier's Chilling Neigh Ability.",
            },
        ],
    },
    'as-one-spectrier': {
        slug: 'as-one-spectrier',
        name: 'As One Spectrier',
        id: 267,
        introducedInGeneration: 8,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 8,
                effect: 'This Ability combines the effects of both Calyrex’s Unnerve Ability and Spectrier’s Grim Neigh Ability.',
            },
            {
                fromGeneration: 9,
                effect: "This Ability combines the effects of both Calyrex's Unnerve Ability and Spectrier's Grim Neigh Ability.",
            },
        ],
    },
    'lingering-aroma': {
        slug: 'lingering-aroma',
        name: 'Lingering Aroma',
        id: 268,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Contact with the Pokémon changes the attacker's Ability to Lingering Aroma.",
            },
        ],
    },
    'seed-sower': {
        slug: 'seed-sower',
        name: 'Seed Sower',
        id: 269,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Grassy Terrain when the Pokémon is hit by an attack.',
            },
        ],
    },
    'thermal-exchange': {
        slug: 'thermal-exchange',
        name: 'Thermal Exchange',
        id: 270,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Boosts the Attack stat when the Pokémon is hit by a Fire-type move. The Pokémon also cannot be burned.',
            },
        ],
    },
    'anger-shell': {
        slug: 'anger-shell',
        name: 'Anger Shell',
        id: 271,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When an attack causes its HP to drop to half or less, the Pokémon gets angry. This lowers its Defense and Sp. Def stats but boosts its Attack, Sp. Atk, and Speed stats.',
            },
        ],
    },
    'purifying-salt': {
        slug: 'purifying-salt',
        name: 'Purifying Salt',
        id: 272,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The Pokémon's pure salt protects it from status conditions and halves the damage taken from Ghost-type moves.",
            },
        ],
    },
    'well-baked-body': {
        slug: 'well-baked-body',
        name: 'Well Baked Body',
        id: 273,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon takes no damage when hit by Fire-type moves. Instead, its Defense stat is sharply boosted.',
            },
        ],
    },
    'wind-rider': {
        slug: 'wind-rider',
        name: 'Wind Rider',
        id: 274,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's Attack stat if Tailwind takes effect or if the Pokémon is hit by a wind move. The Pokémon also takes no damage from wind moves.",
            },
        ],
    },
    'guard-dog': {
        slug: 'guard-dog',
        name: 'Guard Dog',
        id: 275,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Boosts the Pokémon’s Attack stat if intimidated. Moves and items that would force the Pokémon to switch out also fail to work.',
            },
        ],
    },
    'rocky-payload': {
        slug: 'rocky-payload',
        name: 'Rocky Payload',
        id: 276,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Powers up Rock-type moves.',
            },
        ],
    },
    'wind-power': {
        slug: 'wind-power',
        name: 'Wind Power',
        id: 277,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon becomes charged when it is hit by a wind move, boosting the power of the next Electric-type move the Pokémon uses.',
            },
        ],
    },
    'zero-to-hero': {
        slug: 'zero-to-hero',
        name: 'Zero To Hero',
        id: 278,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon transforms into its Hero Form when it switches out.',
            },
        ],
    },
    commander: {
        slug: 'commander',
        name: 'Commander',
        id: 279,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When the Pokémon enters a battle, it goes inside the mouth of an ally Dondozo if one is on the field. The Pokémon then issues commands from there.',
            },
        ],
    },
    electromorphosis: {
        slug: 'electromorphosis',
        name: 'Electromorphosis',
        id: 280,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon becomes charged when it takes damage, boosting the power of the next Electric-type move the Pokémon uses.',
            },
        ],
    },
    protosynthesis: {
        slug: 'protosynthesis',
        name: 'Protosynthesis',
        id: 281,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's most proficient stat in harsh sunlight or if the Pokémon is holding Booster Energy.",
            },
        ],
    },
    'quark-drive': {
        slug: 'quark-drive',
        name: 'Quark Drive',
        id: 282,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Boosts the Pokémon's most proficient stat on Electric Terrain or if the Pokémon is holding Booster Energy.",
            },
        ],
    },
    'good-as-gold': {
        slug: 'good-as-gold',
        name: 'Good As Gold',
        id: 283,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "A body of pure, solid gold gives the Pokémon full immunity to other Pokémon's status moves.",
            },
        ],
    },
    'vessel-of-ruin': {
        slug: 'vessel-of-ruin',
        name: 'Vessel Of Ruin',
        id: 284,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The power of the Pokémon's ruinous vessel lowers the Sp. Atk stats of all Pokémon except itself.",
            },
        ],
    },
    'sword-of-ruin': {
        slug: 'sword-of-ruin',
        name: 'Sword Of Ruin',
        id: 285,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The power of the Pokémon's ruinous sword lowers the Defense stats of all Pokémon except itself.",
            },
        ],
    },
    'tablets-of-ruin': {
        slug: 'tablets-of-ruin',
        name: 'Tablets Of Ruin',
        id: 286,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The power of the Pokémon's ruinous wooden tablets lowers the Attack stats of all Pokémon except itself.",
            },
        ],
    },
    'beads-of-ruin': {
        slug: 'beads-of-ruin',
        name: 'Beads Of Ruin',
        id: 287,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The power of the Pokémon's ruinous beads lowers the Sp. Def stats of all Pokémon except itself.",
            },
        ],
    },
    'orichalcum-pulse': {
        slug: 'orichalcum-pulse',
        name: 'Orichalcum Pulse',
        id: 288,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Turns the sunlight harsh when the Pokémon enters a battle. The ancient pulse thrumming through the Pokémon also boosts its Attack stat in harsh sunlight.',
            },
        ],
    },
    'hadron-engine': {
        slug: 'hadron-engine',
        name: 'Hadron Engine',
        id: 289,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Turns the ground into Electric Terrain when the Pokémon enters a battle. The futuristic engine within the Pokémon also boosts its Sp. Atk stat on Electric Terrain.',
            },
        ],
    },
    opportunist: {
        slug: 'opportunist',
        name: 'Opportunist',
        id: 290,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "If an opponent's stat is boosted, the Pokémon seizes the opportunity to boost the same stat for itself.",
            },
        ],
    },
    'cud-chew': {
        slug: 'cud-chew',
        name: 'Cud Chew',
        id: 291,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When the Pokémon eats a Berry, it will regurgitate that Berry at the end of the next turn and eat it one more time.',
            },
        ],
    },
    sharpness: {
        slug: 'sharpness',
        name: 'Sharpness',
        id: 292,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Powers up slicing moves.',
            },
        ],
    },
    'supreme-overlord': {
        slug: 'supreme-overlord',
        name: 'Supreme Overlord',
        id: 293,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When the Pokémon enters a battle, its Attack and Sp. Atk stats are slightly boosted for each of the allies in its party that have already been defeated.',
            },
        ],
    },
    costar: {
        slug: 'costar',
        name: 'Costar',
        id: 294,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "When the Pokémon enters a battle, it copies an ally's stat changes.",
            },
        ],
    },
    'toxic-debris': {
        slug: 'toxic-debris',
        name: 'Toxic Debris',
        id: 295,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Scatters poison spikes at the feet of the opposing team when the Pokémon takes damage from physical moves.',
            },
        ],
    },
    'armor-tail': {
        slug: 'armor-tail',
        name: 'Armor Tail',
        id: 296,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The mysterious tail covering the Pokémon's head makes opponents unable to use priority moves against the Pokémon or its allies.",
            },
        ],
    },
    'earth-eater': {
        slug: 'earth-eater',
        name: 'Earth Eater',
        id: 297,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'If hit by a Ground-type move, the Pokémon has its HP restored instead of taking damage.',
            },
        ],
    },
    'mycelium-might': {
        slug: 'mycelium-might',
        name: 'Mycelium Might',
        id: 298,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon will always act more slowly when using status moves, but these moves will be unimpeded by the Ability of the target.',
            },
        ],
    },
    'minds-eye': {
        slug: 'minds-eye',
        name: 'Minds Eye',
        id: 299,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The Pokémon ignores changes to opponents' evasiveness, its accuracy can't be lowered, and it can hit Ghost types with Normal-type and Fighting-type moves",
            },
        ],
    },
    'supersweet-syrup': {
        slug: 'supersweet-syrup',
        name: 'Supersweet Syrup',
        id: 300,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Lowers the evasion of opposing Pokémon by 1 stage when first sent into battle',
            },
        ],
    },
    hospitality: {
        slug: 'hospitality',
        name: 'Hospitality',
        id: 301,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "When the Pokémon enters a battle, it showers its ally with hospitality, restoring a small amount of the ally's HP",
            },
        ],
    },
    'toxic-chain': {
        slug: 'toxic-chain',
        name: 'Toxic Chain',
        id: 302,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The power of the Pokémon's toxic chain may badly poison any target the Pokémon hits with a move",
            },
        ],
    },
    'embody-aspect': {
        slug: 'embody-aspect',
        name: 'Embody Aspect',
        id: 303,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The Pokémon's heart fills with memories, causing the Mask to shine and one of the Pokémon's stats to be boosted.",
            },
        ],
    },
    'tera-shift': {
        slug: 'tera-shift',
        name: 'Tera Shift',
        id: 304,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When the Pokémon enters a battle, it absorbs the energy around itself and transforms into its Terastal Form.',
            },
        ],
    },
    'tera-shell': {
        slug: 'tera-shell',
        name: 'Tera Shell',
        id: 305,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The Pokémon's shell contains the powers of each type. All damage-dealing moves that hit the Pokémon when its HP is full will not be very effective.",
            },
        ],
    },
    'teraform-zero': {
        slug: 'teraform-zero',
        name: 'Teraform Zero',
        id: 306,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When Terapagos changes into its Stellar Form, it uses its hidden powers to eliminate all effects of weather and terrain, reducing them to zero.',
            },
        ],
    },
    'poison-puppeteer': {
        slug: 'poison-puppeteer',
        name: 'Poison Puppeteer',
        id: 307,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Pokémon poisoned by Pecharunt's moves will also become confused.",
            },
        ],
    },
    'piercing-drill': {
        slug: 'piercing-drill',
        name: 'Piercing Drill',
        id: 308,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "When the Pokémon uses contact moves, it can hit even targets that are protecting themselves, dealing 1/4 of the damage that the move would otherwise deal. Everything aside from the target's protective effects is still triggered.",
            },
        ],
    },
    dragonize: {
        slug: 'dragonize',
        name: 'Dragonize',
        id: 309,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "The Pokémon's Normal-type moves become Dragon-type moves and their power is boosted by 20%.",
            },
        ],
    },
    'mega-sol': {
        slug: 'mega-sol',
        name: 'Mega Sol',
        id: 310,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'Even when the sunlight has not turned harsh, the Pokémon can use its moves as if the weather were harsh sunlight.',
            },
        ],
    },
    'spicy-spray': {
        slug: 'spicy-spray',
        name: 'Spicy Spray',
        id: 311,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'When the Pokémon takes damage from a move, it burns the attacker.',
            },
        ],
    },
    eelevate: {
        slug: 'eelevate',
        name: 'Eelevate',
        id: 312,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'The Pokémon floats off the ground, making it immune to Ground-type moves, as well as the Spikes, Toxic Spikes, and Sticky Web statuses. When the Pokémon knocks out a target with an attack, its highest stat is boosted by 1 stage.',
            },
        ],
    },
    'fire-mane': {
        slug: 'fire-mane',
        name: 'Fire Mane',
        id: 313,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: "Boosts the power of the Pokémon's Fire-type moves by 50%.",
            },
        ],
    },
    'aura-guard': {
        slug: 'aura-guard',
        name: 'Aura Guard',
        id: 314,
        introducedInGeneration: 9,
        isDangerous: false,
        valuesByGeneration: [
            {
                fromGeneration: 9,
                effect: 'A Pokémon with Aura Guard takes half damage from moves that make contact. Moves affected by Long Reach which make contact will deal regular damage.',
            },
        ],
    },
};
