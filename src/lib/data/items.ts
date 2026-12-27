import { ItemData } from '@/lib/static/types';

export const ITEMS: Record<string, ItemData> = {
    'bright-powder': {
        slug: 'bright-powder',
        name: 'Bright Powder',
        category: 'held-items',
        effect: "Held: Increases the holder's evasion by 1/9 (11 1/9%).",
        introducedInGeneration: 2,
        isDangerous: true,
        sprite: '/items/bright-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that casts a glare to reduce accuracy.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. It casts a tricky glare that lowers the opponent's accuracy.",
            },
        ],
    },
    'white-herb': {
        slug: 'white-herb',
        name: 'White Herb',
        category: 'held-items',
        effect: 'Held: Resets all lowered stats to normal at end of turn. Consumed after use.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/white-herb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores any lowered stat.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It restores any lowered stat in battle. It can be used only once.',
            },
        ],
    },
    'quick-claw': {
        slug: 'quick-claw',
        name: 'Quick Claw',
        category: 'held-items',
        effect: 'Held: Holder has a 3/16 (18.75%) chance to move first.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/quick-claw.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that occasionally allows the first strike.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. A light, sharp claw that lets the bearer move first occasionally.',
            },
        ],
    },
    'mental-herb': {
        slug: 'mental-herb',
        name: 'Mental Herb',
        category: 'held-items',
        effect: 'Held: Consumed to cure infatuation. Gen V: Also removes Taunt, Encore, Torment, Disable, and Cursed Body.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/mental-herb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that snaps POKéMON out of infatuation.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It snaps the holder out of infatuation. It can be used only once.',
            },
        ],
    },
    'king-s-rock': {
        slug: 'king-s-rock',
        name: "King's Rock",
        category: 'held-items',
        effect: 'Held: Damaging moves gain a 10% chance to make their target flinch. Traded on a Poliwhirl: Holder evolves into Politoed. Traded on a Slowpoke: Holder evolves into Slowking.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/king-s-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that may cause flinching when the foe is hit.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It may cause the foe to flinch when the holder inflicts damage.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. When the holder inflicts damage, the target may flinch.',
            },
        ],
    },
    'smoke-ball': {
        slug: 'smoke-ball',
        name: 'Smoke Ball',
        category: 'held-items',
        effect: 'Held: Allows the Holder to escape from any wild battle.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/smoke-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that can be used to flee from a wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It enables the holder to flee from any wild Pokémon without fail.',
            },
        ],
    },
    'focus-band': {
        slug: 'focus-band',
        name: 'Focus Band',
        category: 'held-items',
        effect: 'Held: Holder has 10% chance to survive attacks or self-inflicted damage at 1 HP.',
        introducedInGeneration: 2,
        isDangerous: true,
        sprite: '/items/focus-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that occasionally prevents fainting.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. The holder may endure a potential KO attack, leaving it with just 1 HP.',
            },
        ],
    },
    'scope-lens': {
        slug: 'scope-lens',
        name: 'Scope Lens',
        category: 'held-items',
        effect: "Held: Raises the holder's critical hit ratio by one stage.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/scope-lens.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises the critical-hit rate.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. It is a lens that boosts the holder's critical-hit ratio.",
            },
        ],
    },
    leftovers: {
        slug: 'leftovers',
        name: 'Leftovers',
        category: 'held-items',
        effect: "Held: Restores 1/16 (6.25%) holder's max HP at the end of each turn.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/leftovers.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that gradually restores HP in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. The holder's HP is gradually restored during battle.",
            },
        ],
    },
    'shell-bell': {
        slug: 'shell-bell',
        name: 'Shell Bell',
        category: 'held-items',
        effect: 'Held: Holder receives 1/8 of the damage it deals when attacking.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/shell-bell.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that restores HP upon striking the foe.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. The holder's HP is restored a little every time it inflicts damage.",
            },
        ],
    },
    'lax-incense': {
        slug: 'lax-incense',
        name: 'Lax Incense',
        category: 'held-items',
        effect: "Held: Holder's evasion is increased by 5%. Breeding: Wobbuffet begets a Wynaut Egg.",
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/lax-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A hold item that slightly lowers the foe's accuracy.",
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. The tricky aroma of this incense lowers the foe's accuracy.",
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. The tricky aroma of this incense may make attacks miss the holder.',
            },
        ],
    },
    'wide-lens': {
        slug: 'wide-lens',
        name: 'Wide Lens',
        category: 'held-items',
        effect: 'Held: Provides a 1/10 (10%) boost in accuracy to the holder.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/wide-lens.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a magnifying lens that slightly boosts the accuracy of moves.',
            },
        ],
    },
    'muscle-band': {
        slug: 'muscle-band',
        name: 'Muscle Band',
        category: 'held-items',
        effect: 'Held: Boosts the damage of physical moves used by the holder by 10%.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/muscle-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a headband that slightly boosts the power of physical moves.',
            },
        ],
    },
    'wise-glasses': {
        slug: 'wise-glasses',
        name: 'Wise Glasses',
        category: 'held-items',
        effect: 'Held: Boosts the damage of special moves used by the holder by 1/10 (10%).',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/wise-glasses.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a thick pair of glasses that slightly boosts the power of special moves.',
            },
        ],
    },
    'expert-belt': {
        slug: 'expert-belt',
        name: 'Expert Belt',
        category: 'held-items',
        effect: "Held: Holder's Super Effective moves do 20% extra damage.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/expert-belt.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a well-worn belt that slightly boosts the power of supereffective moves.',
            },
        ],
    },
    'light-clay': {
        slug: 'light-clay',
        name: 'Light Clay',
        category: 'held-items',
        effect: 'Held: Light Screen and Reflect used by the holder last 8 rounds instead of 5.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/light-clay.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of barrier moves like Light Screen and Reflect used by the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of barrier moves like Light Screen and Reflect used by the holder.',
            },
        ],
    },
    'life-orb': {
        slug: 'life-orb',
        name: 'Life Orb',
        category: 'held-items',
        effect: "Held: Holder's moves inflict 30% extra damage, but cost 10% max HP.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/life-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the power of moves, but at the cost of some HP on each hit.',
            },
        ],
    },
    'power-herb': {
        slug: 'power-herb',
        name: 'Power Herb',
        category: 'held-items',
        effect: 'Held: Both turns of a two-turn charge move happen at once. Consumed upon use.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-herb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A single-use item to be held by a Pokémon. It allows the immediate use of a move that charges on the first turn.',
            },
        ],
    },
    'focus-sash': {
        slug: 'focus-sash',
        name: 'Focus Sash',
        category: 'held-items',
        effect: 'Held: Holder survives any single-hit attack at 1 HP if at max HP, then the item is consumed.',
        introducedInGeneration: 4,
        isDangerous: true,
        sprite: '/items/focus-sash.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. If it has full HP, the holder will endure one potential KO attack, leaving 1 HP.',
            },
        ],
    },
    'zoom-lens': {
        slug: 'zoom-lens',
        name: 'Zoom Lens',
        category: 'held-items',
        effect: 'Held: Provides a 1/5 (20%) boost in accuracy if the holder moves after the target.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/zoom-lens.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. If the holder moves after the foe, its critical-hit ratio will be boosted.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. If the holder moves after its target, its accuracy will be boosted.',
            },
        ],
    },
    metronome: {
        slug: 'metronome',
        name: 'Metronome',
        category: 'held-items',
        effect: 'Held: Consectutive uses of the same attack have a cumulative damage boost of 10%. Maximum 100% boost.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/metronome.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that boosts a move used consecutively. Its effect is reset if another move is used.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that boosts a move used consecutively. Its effect is reset if another move is used.',
            },
        ],
    },
    'destiny-knot': {
        slug: 'destiny-knot',
        name: 'Destiny Knot',
        category: 'held-items',
        effect: 'Held: Infatuates opposing Pokémon when holder is inflicted with infatuation.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/destiny-knot.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A long, thin, bright red string to be held by a Pokémon. If the holder becomes infatuated, the foe does too.',
            },
            {
                fromGeneration: 5,
                description:
                    'A long, thin, bright-red string to be held by a Pokémon. If the holder becomes infatuated, the foe does too.',
            },
        ],
    },
    'black-sludge': {
        slug: 'black-sludge',
        name: 'Black Sludge',
        category: 'held-items',
        effect: 'Held: Poison-type holder recovers 1/16 (6.25%) max HP each turn. Non-Poison-Types take 1/8 (12.5%) max HP damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/black-sludge.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A hold item that gradually restores the HP of Poison-type Pokémon. It inflicts damage on all other types.',
            },
            {
                fromGeneration: 5,
                description:
                    'A held item that gradually restores the HP of Poison-type Pokémon. It inflicts damage on all other types.',
            },
        ],
    },
    'icy-rock': {
        slug: 'icy-rock',
        name: 'Icy Rock',
        category: 'held-items',
        effect: 'Held: Hail by the holder lasts 8 rounds instead of 5.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/icy-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of the move Hail used by the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of the move Hail used by the holder.',
            },
        ],
    },
    'smooth-rock': {
        slug: 'smooth-rock',
        name: 'Smooth Rock',
        category: 'held-items',
        effect: 'Held: Sandstorm by the holder lasts 8 rounds instead of 5.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/smooth-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of the move Sandstorm used by the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of the move Sandstorm used by the holder.',
            },
        ],
    },
    'heat-rock': {
        slug: 'heat-rock',
        name: 'Heat Rock',
        category: 'held-items',
        effect: 'Held: Sunny Day by the holder lasts 8 rounds instead of 5.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/heat-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of the move Sunny Day used by the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of the move Sunny Day used by the holder.',
            },
        ],
    },
    'damp-rock': {
        slug: 'damp-rock',
        name: 'Damp Rock',
        category: 'held-items',
        effect: 'Held: Rain Dance by the holder lasts 8 rounds instead of 5.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/damp-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of the move Rain Dance used by the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of the move Rain Dance used by the holder.',
            },
        ],
    },
    'grip-claw': {
        slug: 'grip-claw',
        name: 'Grip Claw',
        category: 'held-items',
        effect: "Held: Holder's multi-turn trapping moves last 5 turns.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/grip-claw.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that extends the duration of multiturn attacks like Bind and Wrap.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that extends the duration of multiturn attacks like Bind and Wrap.',
            },
        ],
    },
    'shed-shell': {
        slug: 'shed-shell',
        name: 'Shed Shell',
        category: 'held-items',
        effect: 'Held: Holder can bypass all trapping effects and switch out. Multi-turn moves still cannot be switched out of.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/shed-shell.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A tough, discarded carapace to be held by a Pokémon. It enables the holder to switch with a waiting Pokémon in battle.',
            },
        ],
    },
    'big-root': {
        slug: 'big-root',
        name: 'Big Root',
        category: 'held-items',
        effect: 'Held: Increases HP recovered from draining moves, Ingrain, and Aqua Ring by 3/10 (30%).',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/big-root.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that boosts the power of HP-stealing moves to let the holder recover more HP.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that boosts the power of HP-stealing moves to let the holder recover more HP.',
            },
        ],
    },
    'razor-claw': {
        slug: 'razor-claw',
        name: 'Razor Claw',
        category: 'held-items',
        effect: "Held: Raises the holder's critical hit ratio by one stage. Held by a Sneasel while levelling up at night: Holder evolves into Weavile.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/razor-claw.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. It is a sharply hooked claw that ups the holder's critical-hit ratio.",
            },
        ],
    },
    'razor-fang': {
        slug: 'razor-fang',
        name: 'Razor Fang',
        category: 'held-items',
        effect: 'Held: Damaging moves gain a 10% chance to make their target flinch. Held by a Gligar while levelling up: Holder evolves into Gliscor.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/razor-fang.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It may cause the foe to flinch when the holder inflicts damage.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It may make foes and allies flinch when the holder inflicts damage.',
            },
        ],
    },
    eviolite: {
        slug: 'eviolite',
        name: 'Eviolite',
        category: 'held-items',
        effect: "Held: Holder has 1.5× Defense and Special Defense, as long as it's not fully evolved.",
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/eviolite.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A mysterious evolutionary lump. When held, it raises the Defense and Sp. Def of a Pokémon that can still evolve.',
            },
        ],
    },
    'float-stone': {
        slug: 'float-stone',
        name: 'Float Stone',
        category: 'held-items',
        effect: 'Held: Holder has 0.5× weight.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/float-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A very light stone. It reduces the weight of a Pokémon when held.',
            },
        ],
    },
    'rocky-helmet': {
        slug: 'rocky-helmet',
        name: 'Rocky Helmet',
        category: 'held-items',
        effect: 'Held: When the holder is hit by a contact move, the attacking Pokémon takes 1/6 its max HP in damage.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/rocky-helmet.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'If the holder of this item takes damage, the attacker will also be damaged upon contact.',
            },
        ],
    },
    'air-balloon': {
        slug: 'air-balloon',
        name: 'Air Balloon',
        category: 'held-items',
        effect: 'Held: Grants immunity to Ground-type moves, Spikes, and Toxic Spikes. Consumed when the holder takes damage from a move.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/air-balloon.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'When held by a Pokémon, the Pokémon will float into the air. When the holder is attacked, this item will burst.',
            },
        ],
    },
    'red-card': {
        slug: 'red-card',
        name: 'Red Card',
        category: 'held-items',
        effect: 'Held: When the holder takes damage from a move, the opponent switches out for another random party Pokémon. Consumed after use.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/red-card.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A card with a mysterious power. When the holder is struck by a foe, the attacker is removed from battle.',
            },
        ],
    },
    'ring-target': {
        slug: 'ring-target',
        name: 'Ring Target',
        category: 'held-items',
        effect: "Held: Negates the holder's type immunities. Ability immunities are not removed.",
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/ring-target.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Moves that would otherwise have no effect will land on the Pokémon that holds it.',
            },
        ],
    },
    'bike-voucher': {
        slug: 'bike-voucher',
        name: 'Bike Voucher',
        category: 'plot-advancement',
        effect: 'Take this voucher to the Bike Shop in Cerulean City and exchange it for a bicycle.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/bike-voucher.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Take this voucher to the Bike Shop in Cerulean City and exchange it for a bicycle.',
            },
        ],
    },
    'binding-band': {
        slug: 'binding-band',
        name: 'Binding Band',
        category: 'held-items',
        effect: 'Held: Doubles the per-turn damage of multi-turn trapping moves.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/binding-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A band that increases the power of binding moves when held.',
            },
        ],
    },
    'absorb-bulb': {
        slug: 'absorb-bulb',
        name: 'Absorb Bulb',
        category: 'held-items',
        effect: "Held: Raises the holder's Special Attack by one stage when it takes Water-type damage.",
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/absorb-bulb.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A consumable bulb. If the holder is hit by a Water-type move, its Sp. Atk will rise.',
            },
        ],
    },
    'cell-battery': {
        slug: 'cell-battery',
        name: 'Cell Battery',
        category: 'held-items',
        effect: "Held: Raises the holder's Attack by one stage when it takes Electric-type damage.",
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/cell-battery.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A consumable battery. If the holder is hit by an Electric-type move, its Attack will rise.',
            },
        ],
    },
    'eject-button': {
        slug: 'eject-button',
        name: 'Eject Button',
        category: 'held-items',
        effect: "Held: When the holder takes damage from a move, it switches out for a party Pokémon of the Trainer's choice.",
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/eject-button.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'If the holder is hit by an attack, it will switch with another Pokémon in your party.',
            },
        ],
    },
    'pass-orb': {
        slug: 'pass-orb',
        name: 'Pass Orb',
        category: 'held-items',
        effect: 'Activates Pass Powers.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/pass-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A mysterious orb containing the power of the Unova region, to be used when generating Pass Power.',
            },
        ],
    },
    'choice-band': {
        slug: 'choice-band',
        name: 'Choice Band',
        category: 'choice',
        effect: 'Held: Increases Attack by 50%, but restricts the holder to only one move.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/choice-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "Raises a move's power, but permits only that move.",
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. This headband ups Attack, but allows the use of only one kind of move.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. This headband ups Attack, but allows the use of only one of its moves.',
            },
        ],
    },
    'choice-scarf': {
        slug: 'choice-scarf',
        name: 'Choice Scarf',
        category: 'choice',
        effect: 'Held: Increases Speed by 50%, but restricts the holder to only one move.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/choice-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. This scarf boosts Speed, but allows the use of only one kind of move.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. This scarf boosts Speed, but allows the use of only one of its moves.',
            },
        ],
    },
    'choice-specs': {
        slug: 'choice-specs',
        name: 'Choice Specs',
        category: 'choice',
        effect: 'Held: Increases Special Attack by 50%, but restricts the holder to only one move.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/choice-specs.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. These distinctive glasses boost Sp. Atk, but allow only one kind of move to be used.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. These distinctive glasses boost Sp. Atk but allow the use of only one of its moves.',
            },
        ],
    },
    'macho-brace': {
        slug: 'macho-brace',
        name: 'Macho Brace',
        category: 'effort-training',
        effect: 'Held: Holder gains double effort values from battles, but has halved Speed in battle.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/macho-brace.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that promotes growth, but reduces SPEED.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stiff and heavy brace that promotes strong growth but lowers Speed.',
            },
        ],
    },
    'power-bracer': {
        slug: 'power-bracer',
        name: 'Power Bracer',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 Attack effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-bracer.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes Attack gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes Attack gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'power-belt': {
        slug: 'power-belt',
        name: 'Power Belt',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 Defense effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-belt.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes Defense gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes Defense gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'power-lens': {
        slug: 'power-lens',
        name: 'Power Lens',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 Special Attack effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-lens.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes Sp. Atk gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes Sp. Atk gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'power-band': {
        slug: 'power-band',
        name: 'Power Band',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 Special Defense effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes Sp. Def gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes Sp. Def gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'power-anklet': {
        slug: 'power-anklet',
        name: 'Power Anklet',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 Speed effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-anklet.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes Speed gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes Speed gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'power-weight': {
        slug: 'power-weight',
        name: 'Power Weight',
        category: 'effort-training',
        effect: 'Held: Holder gains 4 HP effort values, but has halved Speed in battle.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/power-weight.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that promotes HP gain on leveling, but reduces the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that promotes HP gain on leveling, but reduces the Speed stat.',
            },
        ],
    },
    'toxic-orb': {
        slug: 'toxic-orb',
        name: 'Toxic Orb',
        category: 'bad-held-items',
        effect: 'Held: Inflicts Toxic on the holder at the end of the turn. Activates after Poison damage would occur.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/toxic-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a bizarre orb that badly poisons the holder in battle.',
            },
        ],
    },
    'flame-orb': {
        slug: 'flame-orb',
        name: 'Flame Orb',
        category: 'bad-held-items',
        effect: 'Held: Inflicts Burn on the holder at the end of the turn. Activates after Burn damage would occur.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/flame-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a bizarre orb that inflicts a burn on the holder in battle.',
            },
        ],
    },
    'iron-ball': {
        slug: 'iron-ball',
        name: 'Iron Ball',
        category: 'bad-held-items',
        effect: "Held: Holder's Speed is halved. Negates all Ground-type immunities, and makes Flying-types take neutral damage from Ground-type moves. Arena Trap. Spikes, and Toxic Spikes affect the holder.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/iron-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Pokémon hold item that cuts Speed. It makes Flying-type and levitating holders susceptible to Ground moves.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Pokémon held item that cuts Speed. It makes Flying-type and levitating holders susceptible to Ground moves.',
            },
        ],
    },
    'lagging-tail': {
        slug: 'lagging-tail',
        name: 'Lagging Tail',
        category: 'bad-held-items',
        effect: 'Held: Holder moves last in its priority bracket.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/lagging-tail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is tremendously heavy and makes the holder move slower than usual.',
            },
        ],
    },
    'sticky-barb': {
        slug: 'sticky-barb',
        name: 'Sticky Barb',
        category: 'bad-held-items',
        effect: 'Held: Holder takes 1/8 (12.5%) its max HP at the end of each turn. When the holder is hit by a contact move, the attacking Pokémon takes 1/8 its max HP in damage and receive the item if not holding one.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/sticky-barb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A hold item that damages the holder on every turn. It may latch on to foes that touch the holder.',
            },
            {
                fromGeneration: 5,
                description:
                    'A held item that damages the holder on every turn. It may latch on to foes and allies that touch the holder.',
            },
        ],
    },
    'full-incense': {
        slug: 'full-incense',
        name: 'Full Incense',
        category: 'bad-held-items',
        effect: 'Held: Holder moves last in its priority bracket. Breeding: Snorlax begets a Munchlax Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/full-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an exotic-smelling incense that makes the holder bloated and slow moving.',
            },
        ],
    },
    'exp-share': {
        slug: 'exp-share',
        name: 'Exp. Share',
        category: 'training',
        effect: 'Held: Half the experience from a battle is split between Pokémon holding this item.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/exp-share.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that gets EXP. points from battles.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. The holder gets a share of a battle's Exp. Points without battling.",
            },
        ],
    },
    'soothe-bell': {
        slug: 'soothe-bell',
        name: 'Soothe Bell',
        category: 'training',
        effect: 'Held: Doubles the happiness earned by the holder.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/soothe-bell.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that calms spirits and fosters friendship.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a bell with a comforting chime that calms the holder and makes it friendly.',
            },
        ],
    },
    'amulet-coin': {
        slug: 'amulet-coin',
        name: 'Amulet Coin',
        category: 'training',
        effect: 'Held: Doubles the money earned from a battle. Does not stack with Luck Incense.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/amulet-coin.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Doubles money in battle if the holder takes part.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. It doubles a battle's prize money if the holding Pokémon joins in.",
            },
        ],
    },
    'cleanse-tag': {
        slug: 'cleanse-tag',
        name: 'Cleanse Tag',
        category: 'training',
        effect: "Prevents wild encounters of level lower than your party's lead Pokémon.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/cleanse-tag.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that helps repel wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It helps keep wild Pokémon away if the holder is the first one in the party.',
            },
        ],
    },
    everstone: {
        slug: 'everstone',
        name: 'Everstone',
        category: 'training',
        effect: 'Held: Prevents level-based evolution from occuring.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/everstone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A wondrous stone & a hold item that prevents evolution.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. The Pokémon holding this peculiar stone is prevented from evolving.',
            },
        ],
    },
    'lucky-egg': {
        slug: 'lucky-egg',
        name: 'Lucky Egg',
        category: 'training',
        effect: 'Held: Increases EXP earned in battle by 50%.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/lucky-egg.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that boosts EXP. points earned in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an egg filled with happiness that earns extra Exp. Points in battle.',
            },
        ],
    },
    'luck-incense': {
        slug: 'luck-incense',
        name: 'Luck Incense',
        category: 'training',
        effect: 'Held: Doubles the money earned from a battle. Does not stack with Amulet Coin. Breeding: Chansey and Blissey beget a Happiny Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/luck-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "An item to be held by a Pokémon. It doubles a battle's prize money if the holding Pokémon joins in.",
            },
        ],
    },
    'pure-incense': {
        slug: 'pure-incense',
        name: 'Pure Incense',
        category: 'training',
        effect: "Prevents wild encounters of level lower than your party's lead Pokémon. Breeding: Chimecho begets a Chingling Egg.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/pure-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It helps keep wild Pokémon away if the holder is the first one in the party.',
            },
        ],
    },
    'flame-plate': {
        slug: 'flame-plate',
        name: 'Flame Plate',
        category: 'plates',
        effect: "Held: Fire-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Fire.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/flame-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Fire-type moves.',
            },
        ],
    },
    'splash-plate': {
        slug: 'splash-plate',
        name: 'Splash Plate',
        category: 'plates',
        effect: "Held: Water-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Water.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/splash-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Water-type moves.',
            },
        ],
    },
    'zap-plate': {
        slug: 'zap-plate',
        name: 'Zap Plate',
        category: 'plates',
        effect: "Held: Electric-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Electric.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/zap-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Electric-type moves.',
            },
        ],
    },
    'meadow-plate': {
        slug: 'meadow-plate',
        name: 'Meadow Plate',
        category: 'plates',
        effect: "Held: Grass-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Grass.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/meadow-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Grass-type moves.',
            },
        ],
    },
    'icicle-plate': {
        slug: 'icicle-plate',
        name: 'Icicle Plate',
        category: 'plates',
        effect: "Held: Ice-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Ice.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/icicle-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Ice-type moves.',
            },
        ],
    },
    'fist-plate': {
        slug: 'fist-plate',
        name: 'Fist Plate',
        category: 'plates',
        effect: "Held: Fighting-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Fighting.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/fist-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Fighting-type moves.',
            },
        ],
    },
    'toxic-plate': {
        slug: 'toxic-plate',
        name: 'Toxic Plate',
        category: 'plates',
        effect: "Held: Poison-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Poison.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/toxic-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Poison-type moves.',
            },
        ],
    },
    'earth-plate': {
        slug: 'earth-plate',
        name: 'Earth Plate',
        category: 'plates',
        effect: "Held: Ground-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Ground.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/earth-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Ground-type moves.',
            },
        ],
    },
    'sky-plate': {
        slug: 'sky-plate',
        name: 'Sky Plate',
        category: 'plates',
        effect: "Held: Flying-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Flying.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/sky-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Flying-type moves.',
            },
        ],
    },
    'mind-plate': {
        slug: 'mind-plate',
        name: 'Mind Plate',
        category: 'plates',
        effect: "Held: Psychic-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Psychic.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/mind-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Psychic-type moves.',
            },
        ],
    },
    'insect-plate': {
        slug: 'insect-plate',
        name: 'Insect Plate',
        category: 'plates',
        effect: "Held: Bug-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Bug.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/insect-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Bug-type moves.',
            },
        ],
    },
    'stone-plate': {
        slug: 'stone-plate',
        name: 'Stone Plate',
        category: 'plates',
        effect: "Held: Rock-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Rock.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/stone-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Rock-type moves.',
            },
        ],
    },
    'spooky-plate': {
        slug: 'spooky-plate',
        name: 'Spooky Plate',
        category: 'plates',
        effect: "Held: Ghost-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Ghost.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/spooky-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Ghost-type moves.',
            },
        ],
    },
    'draco-plate': {
        slug: 'draco-plate',
        name: 'Draco Plate',
        category: 'plates',
        effect: "Held: Dragon-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Dragon.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/draco-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Dragon-type moves.',
            },
        ],
    },
    'dread-plate': {
        slug: 'dread-plate',
        name: 'Dread Plate',
        category: 'plates',
        effect: "Held: Dark-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Dark.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/dread-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Dark-type moves.',
            },
        ],
    },
    'iron-plate': {
        slug: 'iron-plate',
        name: 'Iron Plate',
        category: 'plates',
        effect: "Held: Steel-Type moves from holder do 20% more damage. Changes Arceus's and Judgment's type to Steel.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/iron-plate.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a stone tablet that boosts the power of Steel-type moves.',
            },
        ],
    },
    'adamant-orb': {
        slug: 'adamant-orb',
        name: 'Adamant Orb',
        category: 'species-specific',
        effect: "Boosts the damage from Dialga's Dragon-type and Steel-type moves by 20%.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/adamant-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A brightly gleaming orb to be held by DIALGA. It boosts the power of Dragon-​ and Steel-type moves.',
            },
            {
                fromGeneration: 5,
                description:
                    'A brightly gleaming orb to be held by Dialga. It boosts the power of Dragon-​ and Steel-type moves.',
            },
        ],
    },
    'lustrous-orb': {
        slug: 'lustrous-orb',
        name: 'Lustrous Orb',
        category: 'species-specific',
        effect: "Boosts the damage from Palkia's Dragon-type and Water-type moves by 20%.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/lustrous-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A beautifully glowing orb to be held by PALKIA. It boosts the power of Dragon-​ and Water-type moves.',
            },
            {
                fromGeneration: 5,
                description:
                    'A beautifully glowing orb to be held by Palkia. It boosts the power of Dragon-​ and Water-type moves.',
            },
        ],
    },
    'soul-dew': {
        slug: 'soul-dew',
        name: 'Soul Dew',
        category: 'species-specific',
        effect: "Raises Latias and Latios's Special Attack and Special Defense by 50%.",
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/soul-dew.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Hold item: Raises SP. ATK & SP. DEF of LATIOS & LATIAS.',
            },
            {
                fromGeneration: 4,
                description:
                    'A wondrous orb to be held by LATIOS or LATIAS. It raises both the Sp. Atk and Sp. Def stats.',
            },
            {
                fromGeneration: 5,
                description:
                    'A wondrous orb to be held by Latios or Latias. It raises both the Sp. Atk and Sp. Def stats.',
            },
        ],
    },
    'deep-sea-tooth': {
        slug: 'deep-sea-tooth',
        name: 'Deep Sea Tooth',
        category: 'species-specific',
        effect: "Doubles Clamperl's Special Attack. Traded on a Clamperl: Holder evolves into Huntail.",
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/deep-sea-tooth.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises the SP. ATK of CLAMPERL.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by CLAMPERL. A fang that gleams a sharp silver, it raises the Sp. Atk stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Clamperl. A fang that gleams a sharp silver, it raises the Sp. Atk stat.',
            },
        ],
    },
    'deep-sea-scale': {
        slug: 'deep-sea-scale',
        name: 'Deep Sea Scale',
        category: 'species-specific',
        effect: "Doubles Clamperl's Special Defense. Traded on a Clamperl: Holder evolves into Gorebyss.",
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/deep-sea-scale.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises the SP. DEF of CLAMPERL.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by CLAMPERL. A scale that shines a faint pink, it raises the Sp. Def stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Clamperl. A scale that shines a faint pink, it raises the Sp. Def stat.',
            },
        ],
    },
    'lift-key': {
        slug: 'lift-key',
        name: 'Lift Key',
        category: 'plot-advancement',
        effect: "A key that operates the elevator in Team Rocket's Hideout. It bears the Team Rocket logo.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/lift-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A key that operates the elevator in Team Rocket's Hideout. It bears the Team Rocket logo.",
            },
        ],
    },
    'light-ball': {
        slug: 'light-ball',
        name: 'Light Ball',
        category: 'species-specific',
        effect: "Doubles Pikachu's Attack and Special Attack. Breed on Pikachu or Raichu: Pichu Egg will have Volt Tackle.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/light-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises the SP. ATK of PIKACHU.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by PIKACHU. It is a puzzling orb that raises the Sp. Atk stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Pikachu. It is a puzzling orb that raises the Attack and Sp. Atk stat.',
            },
        ],
    },
    'lucky-punch': {
        slug: 'lucky-punch',
        name: 'Lucky Punch',
        category: 'species-specific',
        effect: "Raises Chansey's critical hit ratio by two stages.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/lucky-punch.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A hold item that raises CHANSEY's critical-hit rate.",
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by CHANSEY. It is a pair of gloves that boosts CHANSEY's critical-hit ratio.",
            },
            {
                fromGeneration: 5,
                description:
                    "An item to be held by Chansey. It is a pair of gloves that boosts Chansey's critical-hit ratio.",
            },
        ],
    },
    'metal-powder': {
        slug: 'metal-powder',
        name: 'Metal Powder',
        category: 'species-specific',
        effect: "Raises Ditto's Defense and Special Defense by 50%. The boost is lost after transforming.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/metal-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises DEFENSE.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by DITTO. Extremely fine yet hard, this odd powder boosts the Defense stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Ditto. Extremely fine yet hard, this odd powder boosts the Defense stat.',
            },
        ],
    },
    'thick-club': {
        slug: 'thick-club',
        name: 'Thick Club',
        category: 'species-specific',
        effect: "Doubles Cubone or Marowak's Attack.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/thick-club.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A bone of some sort. It can be sold cheaply.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by CUBONE or MAROWAK. It is a hard bone of some sort that boosts the Attack stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Cubone or Marowak. It is a hard bone of some sort that boosts the Attack stat.',
            },
        ],
    },
    leek: {
        slug: 'leek',
        name: 'Leek',
        category: 'species-specific',
        effect: "Raises Farfetch'd's critical hit ratio by two stages.",
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/leek.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A stick of leek. It can be sold cheaply.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item to be held by FARFETCH'D. It is a very long and stiff stalk of leek that boosts the critical-hit ratio.",
            },
            {
                fromGeneration: 5,
                description:
                    "An item to be held by Farfetch'd. It is a very long and stiff stalk of leek that boosts the critical-hit ratio.",
            },
        ],
    },
    'quick-powder': {
        slug: 'quick-powder',
        name: 'Quick Powder',
        category: 'species-specific',
        effect: "Doubles Ditto's Speed when held. The boost is lost after transforming.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/quick-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by DITTO. Extremely fine yet hard, this odd powder boosts the Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by Ditto. Extremely fine yet hard, this odd powder boosts the Speed stat.',
            },
        ],
    },
    'griseous-orb': {
        slug: 'griseous-orb',
        name: 'Griseous Orb',
        category: 'species-specific',
        effect: "Boosts the damage from Giratina's Dragon-type and Ghost-type moves by 20%, and transforms it into Origin Forme.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/griseous-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A glowing orb to be held by GIRATINA. It boosts the power of Dragon- and Ghost-type moves.',
            },
            {
                fromGeneration: 5,
                description:
                    'A glowing orb to be held by Giratina. It boosts the power of Dragon- and Ghost-type moves.',
            },
        ],
    },
    'douse-drive': {
        slug: 'douse-drive',
        name: 'Douse Drive',
        category: 'species-specific',
        effect: 'Grants Genesect a blue, Water-type Techno Blast.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/douse-drive.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A cassette to be held by Genesect. It changes Techno Blast to a Water-type move.',
            },
        ],
    },
    'shock-drive': {
        slug: 'shock-drive',
        name: 'Shock Drive',
        category: 'species-specific',
        effect: 'Grants Genesect a yellow, Electric-type Techno Blast.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/shock-drive.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A cassette to be held by Genesect. It changes Techno Blast to an Electric-type move.',
            },
        ],
    },
    'burn-drive': {
        slug: 'burn-drive',
        name: 'Burn Drive',
        category: 'species-specific',
        effect: 'Grants Genesect a red, Fire-type Techno Blast.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/burn-drive.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A cassette to be held by Genesect. It changes Techno Blast to a Fire-type move.',
            },
        ],
    },
    'chill-drive': {
        slug: 'chill-drive',
        name: 'Chill Drive',
        category: 'species-specific',
        effect: 'Grants Genesect a white, Ice-type Techno Blast.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/chill-drive.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A cassette to be held by Genesect. It changes Techno Blast to an Ice-type move.',
            },
        ],
    },
    'silph-scope': {
        slug: 'silph-scope',
        name: 'Silph Scope',
        category: 'plot-advancement',
        effect: 'A scope that makes unseeable Pokémon visible. It is made by Silph Co.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/silph-scope.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A scope that makes unseeable Pokémon visible. It is made by Silph Co.',
            },
        ],
    },
    'silver-powder': {
        slug: 'silver-powder',
        name: 'Silver Powder',
        category: 'type-enhancement',
        effect: 'Held: Bug-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/silver-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of BUG-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a shiny, silver powder that ups the power of Bug-type moves.',
            },
        ],
    },
    'metal-coat': {
        slug: 'metal-coat',
        name: 'Metal Coat',
        category: 'type-enhancement',
        effect: 'Held: Steel-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/metal-coat.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of STEEL-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a special metallic film that ups the power of Steel-type moves.',
            },
        ],
    },
    'soft-sand': {
        slug: 'soft-sand',
        name: 'Soft Sand',
        category: 'type-enhancement',
        effect: 'Held: Ground-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/soft-sand.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of GROUND-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a loose, silky sand that boosts the power of Ground-type moves.',
            },
        ],
    },
    'hard-stone': {
        slug: 'hard-stone',
        name: 'Hard Stone',
        category: 'type-enhancement',
        effect: 'Held: Rock-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/hard-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of ROCK-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an unbreakable stone that ups the power of Rock-type moves.',
            },
        ],
    },
    'miracle-seed': {
        slug: 'miracle-seed',
        name: 'Miracle Seed',
        category: 'type-enhancement',
        effect: 'Held: Grass-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/miracle-seed.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of GRASS-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a seed imbued with life that ups the power of Grass-type moves.',
            },
        ],
    },
    'black-glasses': {
        slug: 'black-glasses',
        name: 'Black Glasses',
        category: 'type-enhancement',
        effect: 'Held: Dark-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/black-glasses.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of DARK-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a shady-looking pair of glasses that boosts Dark-type moves.',
            },
        ],
    },
    'black-belt': {
        slug: 'black-belt',
        name: 'Black Belt',
        category: 'type-enhancement',
        effect: 'Held: Fighting-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/black-belt.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that boosts FIGHTING-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a belt that boosts determination and Fighting-type moves.',
            },
        ],
    },
    magnet: {
        slug: 'magnet',
        name: 'Magnet',
        category: 'type-enhancement',
        effect: 'Held: Electric-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/magnet.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that boosts ELECTRIC-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a powerful magnet that boosts the power of Electric-type moves.',
            },
        ],
    },
    'mystic-water': {
        slug: 'mystic-water',
        name: 'Mystic Water',
        category: 'type-enhancement',
        effect: 'Held: Water-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/mystic-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of WATER-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a teardrop-shaped gem that ups the power of Water-type moves.',
            },
        ],
    },
    'sharp-beak': {
        slug: 'sharp-beak',
        name: 'Sharp Beak',
        category: 'type-enhancement',
        effect: 'Held: Flying-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/sharp-beak.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of FLYING-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a long, sharp beak that boosts the power of Flying-type moves.',
            },
        ],
    },
    'poison-barb': {
        slug: 'poison-barb',
        name: 'Poison Barb',
        category: 'type-enhancement',
        effect: 'Held: Poison-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/poison-barb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of POISON-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a small, poisonous barb that ups the power of Poison-type moves.',
            },
        ],
    },
    'never-melt-ice': {
        slug: 'never-melt-ice',
        name: 'Never-Melt Ice',
        category: 'type-enhancement',
        effect: 'Held: Ice-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/never-melt-ice.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of ICE-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a piece of ice that repels heat and boosts Ice-type moves.',
            },
        ],
    },
    'spell-tag': {
        slug: 'spell-tag',
        name: 'Spell Tag',
        category: 'type-enhancement',
        effect: 'Held: Ghost-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/spell-tag.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of GHOST-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a sinister, eerie tag that boosts the power of Ghost-type moves.',
            },
        ],
    },
    'twisted-spoon': {
        slug: 'twisted-spoon',
        name: 'Twisted Spoon',
        category: 'type-enhancement',
        effect: 'Held: Psychic-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/twisted-spoon.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that boosts PSYCHIC-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a spoon imbued with telekinetic power that boosts Psychic-type moves.',
            },
        ],
    },
    charcoal: {
        slug: 'charcoal',
        name: 'Charcoal',
        category: 'type-enhancement',
        effect: 'Held: Fire-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/charcoal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of FIRE-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a combustible fuel that boosts the power of Fire-type moves.',
            },
        ],
    },
    'dragon-fang': {
        slug: 'dragon-fang',
        name: 'Dragon Fang',
        category: 'type-enhancement',
        effect: 'Held: Dragon-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/dragon-fang.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of DRAGON-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a hard and sharp fang that ups the power of Dragon-type moves.',
            },
        ],
    },
    'silk-scarf': {
        slug: 'silk-scarf',
        name: 'Silk Scarf',
        category: 'type-enhancement',
        effect: 'Held: Normal-Type moves from holder do 20% more damage.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/silk-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that raises the power of NORMAL-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is a sumptuous scarf that boosts the power of Normal-type moves.',
            },
        ],
    },
    'sea-incense': {
        slug: 'sea-incense',
        name: 'Sea Incense',
        category: 'type-enhancement',
        effect: 'Held: Water-Type moves from holder do 20% more damage. Breeding: Marill or Azumarill beget an Azurill Egg.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/sea-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that slightly boosts WATER-type moves.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is incense with a curious aroma that boosts the power of Water-type moves.',
            },
        ],
    },
    'odd-incense': {
        slug: 'odd-incense',
        name: 'Odd Incense',
        category: 'type-enhancement',
        effect: 'Held: Psychic-Type moves from holder do 20% more damage. Breeding: Mr. Mime begets a Mime Jr. Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/odd-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an exotic-smelling incense that boosts the power of Psychic-type moves.',
            },
        ],
    },
    'rock-incense': {
        slug: 'rock-incense',
        name: 'Rock Incense',
        category: 'type-enhancement',
        effect: 'Held: Rock-Type moves from holder do 20% more damage. Breeding: Sudowoodo begets a Bonsly Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/rock-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an exotic-smelling incense that boosts the power of Rock-type moves.',
            },
        ],
    },
    'wave-incense': {
        slug: 'wave-incense',
        name: 'Wave Incense',
        category: 'type-enhancement',
        effect: 'Held: Water-Type moves from holder do 20% more damage. Breeding: Mantine begets a Mantyke Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/wave-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an exotic-smelling incense that boosts the power of Water-type moves.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It is incense with a curious aroma that boosts the power of Water-type moves.',
            },
        ],
    },
    'rose-incense': {
        slug: 'rose-incense',
        name: 'Rose Incense',
        category: 'type-enhancement',
        effect: 'Held: Grass-Type moves from holder do 20% more damage. Breeding: Roselia or Roserade beget a Budew Egg.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/rose-incense.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It is an exotic-smelling incense that boosts the power of Grass-type moves.',
            },
        ],
    },
    'occa-berry': {
        slug: 'occa-berry',
        name: 'Occa Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Fire-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/occa-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Fire-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Fire-type attack against the holding Pokémon.',
            },
        ],
    },
    'passho-berry': {
        slug: 'passho-berry',
        name: 'Passho Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Water-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/passho-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Water-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Water-type attack against the holding Pokémon.',
            },
        ],
    },
    'wacan-berry': {
        slug: 'wacan-berry',
        name: 'Wacan Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Electric-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/wacan-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Electric-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Electric-type attack against the holding Pokémon.',
            },
        ],
    },
    'rindo-berry': {
        slug: 'rindo-berry',
        name: 'Rindo Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Grass-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/rindo-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Grass-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Grass-type attack against the holding Pokémon.',
            },
        ],
    },
    'yache-berry': {
        slug: 'yache-berry',
        name: 'Yache Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Ice-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/yache-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Ice-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Ice-type attack against the holding Pokémon.',
            },
        ],
    },
    'chople-berry': {
        slug: 'chople-berry',
        name: 'Chople Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Fighting-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/chople-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Fighting-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Fighting-type attack against the holding Pokémon.',
            },
        ],
    },
    'kebia-berry': {
        slug: 'kebia-berry',
        name: 'Kebia Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Poison-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/kebia-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Poison-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Poison-type attack against the holding Pokémon.',
            },
        ],
    },
    'shuca-berry': {
        slug: 'shuca-berry',
        name: 'Shuca Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Ground-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/shuca-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Ground-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Ground-type attack against the holding Pokémon.',
            },
        ],
    },
    'coba-berry': {
        slug: 'coba-berry',
        name: 'Coba Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Flying-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/coba-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Flying-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Flying-type attack against the holding Pokémon.',
            },
        ],
    },
    'payapa-berry': {
        slug: 'payapa-berry',
        name: 'Payapa Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Psychic-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/payapa-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Psychic-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Psychic-type attack against the holding Pokémon.',
            },
        ],
    },
    'tanga-berry': {
        slug: 'tanga-berry',
        name: 'Tanga Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Bug-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tanga-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Bug-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Bug-type attack against the holding Pokémon.',
            },
        ],
    },
    'charti-berry': {
        slug: 'charti-berry',
        name: 'Charti Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Rock-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/charti-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Rock-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Rock-type attack against the holding Pokémon.',
            },
        ],
    },
    'kasib-berry': {
        slug: 'kasib-berry',
        name: 'Kasib Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Ghost-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/kasib-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Ghost-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Ghost-type attack against the holding Pokémon.',
            },
        ],
    },
    'haban-berry': {
        slug: 'haban-berry',
        name: 'Haban Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Dragon-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/haban-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Dragon-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Dragon-type attack against the holding Pokémon.',
            },
        ],
    },
    'colbur-berry': {
        slug: 'colbur-berry',
        name: 'Colbur Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Dark-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/colbur-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Dark-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Dark-type attack against the holding Pokémon.',
            },
        ],
    },
    'babiri-berry': {
        slug: 'babiri-berry',
        name: 'Babiri Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a super-effective Steel-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/babiri-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's supereffective Steel-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a supereffective Steel-type attack against the holding Pokémon.',
            },
        ],
    },
    'chilan-berry': {
        slug: 'chilan-berry',
        name: 'Chilan Berry',
        category: 'type-protection',
        effect: 'Held: Consumed when struck by a Normal-type attack to halve the damage.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/chilan-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it weakens a foe's Normal-type attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'Weakens a Normal-type attack against the Pokémon holding this berry.',
            },
        ],
    },
    'red-scarf': {
        slug: 'red-scarf',
        name: 'Red Scarf',
        category: 'scarves',
        effect: "Raises the holder's Coolness while in a contest.",
        introducedInGeneration: 3,
        removedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/red-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises COOL in CONTESTS.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the “Cool” aspect of the holder in a Contest.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It boosts the Cool aspect of the holder in a Contest.',
            },
        ],
    },
    'blue-scarf': {
        slug: 'blue-scarf',
        name: 'Blue Scarf',
        category: 'scarves',
        effect: "Raises the holder's Beauty while in a contest.",
        introducedInGeneration: 3,
        removedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/blue-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises BEAUTY in CONTESTS.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the “Beauty” aspect of the holder in a Contest.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It boosts the Beauty aspect of the holder in a Contest.',
            },
        ],
    },
    'pink-scarf': {
        slug: 'pink-scarf',
        name: 'Pink Scarf',
        category: 'scarves',
        effect: "Raises the holder's Cuteness while in a contest.",
        introducedInGeneration: 3,
        removedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/pink-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises CUTE in CONTESTS.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the “Cute” aspect of the holder in a Contest.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It boosts the Cute aspect of the holder in a Contest.',
            },
        ],
    },
    'green-scarf': {
        slug: 'green-scarf',
        name: 'Green Scarf',
        category: 'scarves',
        effect: "Raises the holder's Smartness while in a contest.",
        introducedInGeneration: 3,
        removedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/green-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises SMART in CONTESTS.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the “Smart” aspect of the holder in a Contest.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It boosts the Smart aspect of the holder in a Contest.',
            },
        ],
    },
    'yellow-scarf': {
        slug: 'yellow-scarf',
        name: 'Yellow Scarf',
        category: 'scarves',
        effect: "Raises the holder's Toughness while in a contest.",
        introducedInGeneration: 3,
        removedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/yellow-scarf.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises TOUGH in CONTESTS.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item to be held by a Pokémon. It boosts the “Tough” aspect of the holder in a Contest.',
            },
            {
                fromGeneration: 5,
                description:
                    'An item to be held by a Pokémon. It boosts the Tough aspect of the holder in a Contest.',
            },
        ],
    },
    'fire-gem': {
        slug: 'fire-gem',
        name: 'Fire Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Fire-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/fire-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of fire. When held, it strengthens the power of a Fire-type move only once.',
            },
        ],
    },
    'water-gem': {
        slug: 'water-gem',
        name: 'Water Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Water-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/water-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of water. When held, it strengthens the power of a Water-type move only once.',
            },
        ],
    },
    'electric-gem': {
        slug: 'electric-gem',
        name: 'Electric Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Electric-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/electric-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of electricity. When held, it strengthens the power of an Electric-type move only once.',
            },
        ],
    },
    'grass-gem': {
        slug: 'grass-gem',
        name: 'Grass Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Grass-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/grass-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of nature. When held, it strengthens the power of a Grass-type move only once.',
            },
        ],
    },
    'ice-gem': {
        slug: 'ice-gem',
        name: 'Ice Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Ice-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/ice-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of ice. When held, it strengthens the power of an Ice-type move only once.',
            },
        ],
    },
    'fighting-gem': {
        slug: 'fighting-gem',
        name: 'Fighting Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Fighting-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/fighting-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of combat. When held, it strengthens the power of a Fighting-type move only once.',
            },
        ],
    },
    'poison-gem': {
        slug: 'poison-gem',
        name: 'Poison Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Poison-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/poison-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of poison. When held, it strengthens the power of a Poison-type move only once.',
            },
        ],
    },
    'ground-gem': {
        slug: 'ground-gem',
        name: 'Ground Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Ground-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/ground-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of land. When held, it strengthens the power of a Ground-type move only once.',
            },
        ],
    },
    'flying-gem': {
        slug: 'flying-gem',
        name: 'Flying Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Flying-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/flying-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of air. When held, it strengthens the power of a Flying-type move only once.',
            },
        ],
    },
    'psychic-gem': {
        slug: 'psychic-gem',
        name: 'Psychic Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Psychic-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/psychic-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of the mind. When held, it strengthens the power of a Psychic-type move only once.',
            },
        ],
    },
    'bug-gem': {
        slug: 'bug-gem',
        name: 'Bug Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Bug-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bug-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an insect-like essence. When held, it strengthens the power of a Bug-type move only once.',
            },
        ],
    },
    'rock-gem': {
        slug: 'rock-gem',
        name: 'Rock Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Rock-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/rock-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of rock. When held, it strengthens the power of a Rock-type move only once.',
            },
        ],
    },
    'ghost-gem': {
        slug: 'ghost-gem',
        name: 'Ghost Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Ghost-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/ghost-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with a spectral essence. When held, it strengthens the power of a Ghost-type move only once.',
            },
        ],
    },
    'dark-gem': {
        slug: 'dark-gem',
        name: 'Dark Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Dark-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/dark-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of darkness. When held, it strengthens the power of a Dark-type move only once.',
            },
        ],
    },
    'steel-gem': {
        slug: 'steel-gem',
        name: 'Steel Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Steel-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/steel-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an essence of steel. When held, it strengthens the power of a Steel-type move only once.',
            },
        ],
    },
    'dragon-gem': {
        slug: 'dragon-gem',
        name: 'Dragon Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Dragon-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/dragon-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with a draconic essence. When held, it strengthens the power of a Dragon-type move only once.',
            },
        ],
    },
    'normal-gem': {
        slug: 'normal-gem',
        name: 'Normal Gem',
        category: 'jewels',
        effect: 'Held: When the holder uses a damaging Normal-type move, the move has 1.5× power and this item is consumed.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/normal-gem.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gem with an ordinary essence. When held, it strengthens the power of a Normal-type move only once.',
            },
        ],
    },
    'cheri-berry': {
        slug: 'cheri-berry',
        name: 'Cheri Berry',
        category: 'medicine',
        effect: 'Held: Consumed when paralyzed to cure paralysis.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/cheri-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that heals paralysis in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from paralysis.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it recovers from paralysis.',
            },
        ],
    },
    'chesto-berry': {
        slug: 'chesto-berry',
        name: 'Chesto Berry',
        category: 'medicine',
        effect: 'Held: Consumed when asleep to cure sleep.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/chesto-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that awakens POKéMON in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from sleep.',
            },
            {
                fromGeneration: 5,
                description: 'If held by a Pokémon, it recovers from sleep.',
            },
        ],
    },
    'pecha-berry': {
        slug: 'pecha-berry',
        name: 'Pecha Berry',
        category: 'medicine',
        effect: 'Held: Consumed when poisoned to cure poison.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/pecha-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that heals poisoning in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from poison.',
            },
            {
                fromGeneration: 5,
                description: 'If held by a Pokémon, it recovers from poison.',
            },
        ],
    },
    'rawst-berry': {
        slug: 'rawst-berry',
        name: 'Rawst Berry',
        category: 'medicine',
        effect: 'Held: Consumed when burned to cure a burn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/rawst-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that heals a burn in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from a burn.',
            },
            {
                fromGeneration: 5,
                description: 'If held by a Pokémon, it recovers from a burn.',
            },
        ],
    },
    'aspear-berry': {
        slug: 'aspear-berry',
        name: 'Aspear Berry',
        category: 'medicine',
        effect: 'Held: Consumed when frozen to cure frozen.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/aspear-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that defrosts POKéMON in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to defrost it. ',
            },
            {
                fromGeneration: 5,
                description: 'If held by a Pokémon, it defrosts it.',
            },
        ],
    },
    'leppa-berry': {
        slug: 'leppa-berry',
        name: 'Leppa Berry',
        category: 'medicine',
        effect: 'Held: Consumed when a move runs out of PP to restore its PP by 10.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/leppa-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores 10 PP in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. It may be used or held by a Pokémon to restore a move's PP by 10.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores a move's PP by 10.",
            },
        ],
    },
    'oran-berry': {
        slug: 'oran-berry',
        name: 'Oran Berry',
        category: 'medicine',
        effect: 'Held: Consumed at 1/2 max HP to recover 10 HP.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/oran-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores 10 HP in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to heal the user by just 10 HP.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it heals the user by just 10 HP.',
            },
        ],
    },
    'persim-berry': {
        slug: 'persim-berry',
        name: 'Persim Berry',
        category: 'medicine',
        effect: 'Held: Consumed when confused to cure confusion.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/persim-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that heals confusion in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from confusion.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it recovers from confusion.',
            },
        ],
    },
    'lum-berry': {
        slug: 'lum-berry',
        name: 'Lum Berry',
        category: 'medicine',
        effect: 'Held: Consumed to cure any status condition or confusion.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/lum-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that heals status in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. It may be used or held by a Pokémon to recover from any status problem.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it recovers from any status problem.',
            },
        ],
    },
    'sitrus-berry': {
        slug: 'sitrus-berry',
        name: 'Sitrus Berry',
        category: 'medicine',
        effect: 'Held: Consumed at 1/2 max HP to recover 1/4 max HP.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/sitrus-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores 30 HP in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. It may be used or held by a Pokémon to heal the user's HP a little.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it heals the user's HP a little.",
            },
        ],
    },
    'enigma-berry': {
        slug: 'enigma-berry',
        name: 'Enigma Berry',
        category: 'other',
        effect: 'Held: Consumed when struck by a super-effective attack to restore 1/4 max HP.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/enigma-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow a mystery.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores its HP if it is hit by a foe's supereffective attack.",
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it restores its HP if it is hit by any supereffective attack.',
            },
        ],
    },
    'jaboca-berry': {
        slug: 'jaboca-berry',
        name: 'Jaboca Berry',
        category: 'other',
        effect: "Held: Consumed to deal 1/8 attacker's max HP when holder is struck by a physical attack.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/jaboca-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, and if a foe's physical attack lands, the foe also takes damage.",
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon and a physical attack lands, the attacker also takes damage.',
            },
        ],
    },
    'rowap-berry': {
        slug: 'rowap-berry',
        name: 'Rowap Berry',
        category: 'other',
        effect: "Held: Consumed to deal 1/8 attacker's max HP when holder is struck by a special attack.",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/rowap-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, and if a foe's special attack lands, the foe also takes damage.",
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon and a special attack lands, the attacker also takes damage.',
            },
        ],
    },
    'liechi-berry': {
        slug: 'liechi-berry',
        name: 'Liechi Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost Attack.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/liechi-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises ATTACK in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its Attack stat in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its Attack stat in a pinch.',
            },
        ],
    },
    'ganlon-berry': {
        slug: 'ganlon-berry',
        name: 'Ganlon Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost Defense.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/ganlon-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises DEFENSE in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its Defense stat in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its Defense stat in a pinch.',
            },
        ],
    },
    'salac-berry': {
        slug: 'salac-berry',
        name: 'Salac Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost Speed.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/salac-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises SPEED in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its Speed stat in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its Speed stat in a pinch.',
            },
        ],
    },
    'petaya-berry': {
        slug: 'petaya-berry',
        name: 'Petaya Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost Special Attack.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/petaya-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises SP. ATK in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its Sp. Atk stat in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its Sp. Atk stat in a pinch.',
            },
        ],
    },
    'apicot-berry': {
        slug: 'apicot-berry',
        name: 'Apicot Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost Special Defense.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/apicot-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that raises SP. DEF in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its Sp. Def stat in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its Sp. Def stat in a pinch.',
            },
        ],
    },
    'lansat-berry': {
        slug: 'lansat-berry',
        name: 'Lansat Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost critical hit ratio by two stages.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/lansat-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that ups the critical-hit rate in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises its critical-hit ratio in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises its critical-hit ratio in a pinch.',
            },
        ],
    },
    'starf-berry': {
        slug: 'starf-berry',
        name: 'Starf Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost a random stat by two stages.',
        introducedInGeneration: 3,
        isDangerous: true,
        sprite: '/items/starf-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A hold item that sharply boosts a stat in a pinch.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it sharply raises one of its stats in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it sharply raises one of its stats in a pinch.',
            },
        ],
    },
    'micle-berry': {
        slug: 'micle-berry',
        name: 'Micle Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP to boost accuracy of next move by 20%. (Gen IV: Perfect accuracy)',
        introducedInGeneration: 4,
        isDangerous: true,
        sprite: '/items/micle-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it raises the accuracy of a move just once in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it raises the accuracy of a move just once in a pinch.',
            },
        ],
    },
    'custap-berry': {
        slug: 'custap-berry',
        name: 'Custap Berry',
        category: 'in-a-pinch',
        effect: 'Held: Consumed at 1/4 max HP when using a move to go first.',
        introducedInGeneration: 4,
        isDangerous: true,
        sprite: '/items/custap-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. If held by a Pokémon, it gets to move first just once in a pinch.',
            },
            {
                fromGeneration: 5,
                description:
                    'If held by a Pokémon, it gets to move first just once in a pinch.',
            },
        ],
    },
    'figy-berry': {
        slug: 'figy-berry',
        name: 'Figy Berry',
        category: 'picky-healing',
        effect: 'Held: Consumed at 1/2 max HP to restore 1/8 max HP. Confuses Pokémon that dislike spicy flavor.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/figy-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores HP but may confuse.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores the user's HP in a pinch, but may also cause confusion.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores the user's HP in a pinch, but will cause confusion if it hates the taste.",
            },
        ],
    },
    'wiki-berry': {
        slug: 'wiki-berry',
        name: 'Wiki Berry',
        category: 'picky-healing',
        effect: 'Held: Consumed at 1/2 max HP to restore 1/8 max HP. Confuses Pokémon that dislike dry flavor.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/wiki-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores HP but may confuse.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores the user's HP in a pinch, but may also cause confusion.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores the user's HP in a pinch, but will cause confusion if it hates the taste.",
            },
        ],
    },
    'mago-berry': {
        slug: 'mago-berry',
        name: 'Mago Berry',
        category: 'picky-healing',
        effect: 'Held: Consumed at 1/2 max HP to restore 1/8 max HP. Confuses Pokémon that dislike sweet flavor.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/mago-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores HP but may confuse.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores the user's HP in a pinch, but may also cause confusion.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores the user's HP in a pinch, but will cause confusion if it hates the taste.",
            },
        ],
    },
    'aguav-berry': {
        slug: 'aguav-berry',
        name: 'Aguav Berry',
        category: 'picky-healing',
        effect: 'Held: Consumed at 1/2 max HP to restore 1/8 max HP. Confuses Pokémon that dislike bitter flavor.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/aguav-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores HP but may confuse.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores the user's HP in a pinch, but may also cause confusion.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores the user's HP in a pinch, but will cause confusion if it hates the taste.",
            },
        ],
    },
    'iapapa-berry': {
        slug: 'iapapa-berry',
        name: 'Iapapa Berry',
        category: 'picky-healing',
        effect: 'Held: Consumed at 1/2 max HP to restore 1/8 max HP. Confuses Pokémon that dislike sour flavor.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/iapapa-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A hold item that restores HP but may confuse.',
            },
            {
                fromGeneration: 4,
                description:
                    "A Poffin ingredient. If held by a Pokémon, it restores the user's HP in a pinch, but may also cause confusion.",
            },
            {
                fromGeneration: 5,
                description:
                    "If held by a Pokémon, it restores the user's HP in a pinch, but will cause confusion if it hates the taste.",
            },
        ],
    },
    'guard-spec': {
        slug: 'guard-spec',
        name: 'Guard Spec',
        category: 'stat-boosts',
        effect: 'Prevents stat changes in battle for five turns in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/guard-spec.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Prevents stat reduction when used in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    "An item that prevents stat reduction among the Trainer's party Pokémon for five turns after use.",
            },
        ],
    },
    'dire-hit': {
        slug: 'dire-hit',
        name: 'Dire Hit',
        category: 'stat-boosts',
        effect: 'Increases the chance of a critical hit in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/dire-hit.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the critical-hit ratio during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the critical-hit ratio of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
            {
                fromGeneration: 5,
                description:
                    'It raises the critical-hit ratio greatly. It can be used only once and wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-attack': {
        slug: 'x-attack',
        name: 'X Attack',
        category: 'stat-boosts',
        effect: 'Raises Attack by one stage in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/x-attack.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the stat ATTACK during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the Attack stat of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-defense': {
        slug: 'x-defense',
        name: 'X Defense',
        category: 'stat-boosts',
        effect: 'Raises Defense by one stage in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/x-defense.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the stat DEFENSE during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the Defense stat of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-speed': {
        slug: 'x-speed',
        name: 'X Speed',
        category: 'stat-boosts',
        effect: 'Raises Speed by one stage in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/x-speed.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the stat SPEED during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the Speed stat of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-accuracy': {
        slug: 'x-accuracy',
        name: 'X Accuracy',
        category: 'stat-boosts',
        effect: 'Raises accuracy by one stage in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/x-accuracy.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Raises accuracy of attack moves during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the accuracy of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-sp-atk': {
        slug: 'x-sp-atk',
        name: 'X Sp Atk',
        category: 'stat-boosts',
        effect: 'Raises Special Attack by one stage in battle.  Raises happiness.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/x-sp-atk.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the stat SP. ATK during one battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that raises the Sp. Atk stat of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'x-sp-def': {
        slug: 'x-sp-def',
        name: 'X Sp Def',
        category: 'stat-boosts',
        effect: 'Raises Special Defense by one stage in battle.  Raises happiness.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/x-sp-def.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An item that raises the Sp. Def stat of a Pokémon in battle. It wears off if the Pokémon is withdrawn.',
            },
        ],
    },
    'grass-mail': {
        slug: 'grass-mail',
        name: 'Grass Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/grass-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a refreshingly green field. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'flame-mail': {
        slug: 'flame-mail',
        name: 'Flame Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/flame-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of flames in blazing red. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'bubble-mail': {
        slug: 'bubble-mail',
        name: 'Bubble Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/bubble-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a blue world underwater. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'bloom-mail': {
        slug: 'bloom-mail',
        name: 'Bloom Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/bloom-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of pretty floral patterns. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'tunnel-mail': {
        slug: 'tunnel-mail',
        name: 'Tunnel Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tunnel-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a dimly lit coal mine. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'steel-mail': {
        slug: 'steel-mail',
        name: 'Steel Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/steel-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of cool mechanical designs. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'heart-mail': {
        slug: 'heart-mail',
        name: 'Heart Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/heart-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of giant heart patterns. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'snow-mail': {
        slug: 'snow-mail',
        name: 'Snow Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/snow-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a chilly, snow-covered world. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'space-mail': {
        slug: 'space-mail',
        name: 'Space Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/space-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print depicting the huge expanse of space. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'air-mail': {
        slug: 'air-mail',
        name: 'Air Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/air-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of colorful letter sets. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'mosaic-mail': {
        slug: 'mosaic-mail',
        name: 'Mosaic Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/mosaic-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a vivid rainbow pattern. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'brick-mail': {
        slug: 'brick-mail',
        name: 'Brick Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/brick-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Stationery featuring a print of a tough-looking brick pattern. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'orange-mail': {
        slug: 'orange-mail',
        name: 'Orange Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/orange-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A ZIGZAGOON-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'harbor-mail': {
        slug: 'harbor-mail',
        name: 'Harbor Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/harbor-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A WINGULL-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'glitter-mail': {
        slug: 'glitter-mail',
        name: 'Glitter Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/glitter-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A PIKACHU-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'mech-mail': {
        slug: 'mech-mail',
        name: 'Mech Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/mech-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A MAGNEMITE-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'wood-mail': {
        slug: 'wood-mail',
        name: 'Wood Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/wood-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A SLAKOTH-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'wave-mail': {
        slug: 'wave-mail',
        name: 'Wave Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/wave-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A WAILMER-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'bead-mail': {
        slug: 'bead-mail',
        name: 'Bead Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/bead-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'MAIL featuring a sketch of the holding POKéMON.',
            },
        ],
    },
    'shadow-mail': {
        slug: 'shadow-mail',
        name: 'Shadow Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/shadow-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A DUSKULL-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'tropic-mail': {
        slug: 'tropic-mail',
        name: 'Tropic Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tropic-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A BELLOSSOM-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'dream-mail': {
        slug: 'dream-mail',
        name: 'Dream Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/dream-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'MAIL featuring a sketch of the holding POKéMON.',
            },
        ],
    },
    'fab-mail': {
        slug: 'fab-mail',
        name: 'Fab Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/fab-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A gorgeous-print MAIL to be held by a POKéMON.',
            },
        ],
    },
    'retro-mail': {
        slug: 'retro-mail',
        name: 'Retro Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/retro-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'MAIL featuring the drawings of three POKéMON.',
            },
        ],
    },
    'greet-mail': {
        slug: 'greet-mail',
        name: 'Greet Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/greet-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for introductory greetings. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'favored-mail': {
        slug: 'favored-mail',
        name: 'Favored Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/favored-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for writing about your favorite things. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'rsvp-mail': {
        slug: 'rsvp-mail',
        name: 'Rsvp Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/rsvp-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for invitations. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'thanks-mail': {
        slug: 'thanks-mail',
        name: 'Thanks Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/thanks-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for a thank-you note. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'inquiry-mail': {
        slug: 'inquiry-mail',
        name: 'Inquiry Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/inquiry-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for writing questions. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'like-mail': {
        slug: 'like-mail',
        name: 'Like Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/like-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for writing recommendations. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'reply-mail': {
        slug: 'reply-mail',
        name: 'Reply Mail',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/reply-mail.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery designed for writing a reply. Let a Pokémon hold it for delivery.',
            },
        ],
    },
    'bridge-mail-s': {
        slug: 'bridge-mail-s',
        name: 'Bridge Mail S',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bridge-mail-s.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery featuring a print of a sky-piercing bridge. Let a Pokémon hold it for use.',
            },
        ],
    },
    'bridge-mail-d': {
        slug: 'bridge-mail-d',
        name: 'Bridge Mail D',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bridge-mail-d.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery featuring a print of a red drawbridge. Let a Pokémon hold it for use.',
            },
        ],
    },
    'bridge-mail-t': {
        slug: 'bridge-mail-t',
        name: 'Bridge Mail T',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bridge-mail-t.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery featuring a print of a steel suspension bridge. Let a Pokémon hold it for use.',
            },
        ],
    },
    'bridge-mail-v': {
        slug: 'bridge-mail-v',
        name: 'Bridge Mail V',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bridge-mail-v.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery featuring a print of a brick bridge. Let a Pokémon hold it for use.',
            },
        ],
    },
    'bridge-mail-m': {
        slug: 'bridge-mail-m',
        name: 'Bridge Mail M',
        category: 'all-mail',
        effect: 'Lets a Trainer write a message and send it via Pokémon trade.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/bridge-mail-m.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Stationery featuring a print of an arched bridge. Let a Pokémon hold it for use.',
            },
        ],
    },
    potion: {
        slug: 'potion',
        name: 'Potion',
        category: 'healing',
        effect: 'Restores 20 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/potion.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Restores the HP of a POKéMON by 20 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine for wounds. It restores the HP of one Pokémon by just 20 points.',
            },
        ],
    },
    'full-restore': {
        slug: 'full-restore',
        name: 'Full Restore',
        category: 'healing',
        effect: 'Restores HP to full and cures any status ailment and confusion.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/full-restore.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Fully restores the HP and status of a POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A medicine that fully restores the HP and heals any status problems of a single Pokémon.',
            },
        ],
    },
    'max-potion': {
        slug: 'max-potion',
        name: 'Max Potion',
        category: 'healing',
        effect: 'Restores HP to full.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/max-potion.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Fully restores the HP of a POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine for wounds. It completely restores the HP of a single Pokémon.',
            },
        ],
    },
    'hyper-potion': {
        slug: 'hyper-potion',
        name: 'Hyper Potion',
        category: 'healing',
        effect: 'Restores 200 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/hyper-potion.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Restores the HP of a POKéMON by 200 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine for wounds. It restores the HP of one Pokémon by 200 points.',
            },
        ],
    },
    'super-potion': {
        slug: 'super-potion',
        name: 'Super Potion',
        category: 'healing',
        effect: 'Restores 50 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/super-potion.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Restores the HP of a POKéMON by 50 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine for wounds. It restores the HP of one Pokémon by 50 points.',
            },
        ],
    },
    'fresh-water': {
        slug: 'fresh-water',
        name: 'Fresh Water',
        category: 'healing',
        effect: 'Restores 50 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/fresh-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A mineral water that restores HP by 50 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'Water with a high mineral content. It restores the HP of one Pokémon by 50 points.',
            },
        ],
    },
    'soda-pop': {
        slug: 'soda-pop',
        name: 'Soda Pop',
        category: 'healing',
        effect: 'Restores 60 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/soda-pop.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A fizzy soda drink that restores HP by 60 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A fizzy soda drink. It restores the HP of one Pokémon by 60 points.',
            },
        ],
    },
    lemonade: {
        slug: 'lemonade',
        name: 'Lemonade',
        category: 'healing',
        effect: 'Restores 80 HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/lemonade.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A very sweet drink that restores HP by 80 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very sweet drink. It restores the HP of one Pokémon by 80 points.',
            },
        ],
    },
    'moomoo-milk': {
        slug: 'moomoo-milk',
        name: 'Moomoo Milk',
        category: 'healing',
        effect: 'Restores 100 HP.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/moomoo-milk.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A nutritious milk that restores HP by 100 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'Milk with a very high nutrition content. It restores the HP of one Pokémon by 100 points.',
            },
        ],
    },
    'energy-powder': {
        slug: 'energy-powder',
        name: 'Energy Powder',
        category: 'healing',
        effect: 'Restores 50 HP, but lowers happiness.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/energy-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A bitter powder that restores HP by 50 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very bitter medicine powder. It restores the HP of one Pokémon by 50 points.',
            },
        ],
    },
    'energy-root': {
        slug: 'energy-root',
        name: 'Energy Root',
        category: 'healing',
        effect: 'Restores 200 HP, but lowers happiness.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/energy-root.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A bitter root that restores HP by 200 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very bitter root. It restores the HP of one Pokémon by 200 points.',
            },
        ],
    },
    'berry-juice': {
        slug: 'berry-juice',
        name: 'Berry Juice',
        category: 'healing',
        effect: 'Restores 20 HP.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/berry-juice.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A 100% pure juice that restores HP by 20 points.',
            },
            {
                fromGeneration: 4,
                description:
                    'A 100% pure juice made of Berries. It restores the HP of one Pokémon by just 20 points.',
            },
        ],
    },
    'sweet-heart': {
        slug: 'sweet-heart',
        name: 'Sweet Heart',
        category: 'healing',
        effect: 'Restores 20 HP.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/sweet-heart.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Very sweet chocolate. It restores the HP of one Pokémon by only 20 points.',
            },
        ],
    },
    antidote: {
        slug: 'antidote',
        name: 'Antidote',
        category: 'status-cures',
        effect: 'Cures poison.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/antidote.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Heals a poisoned POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It lifts the effect of poison from one Pokémon.',
            },
        ],
    },
    'burn-heal': {
        slug: 'burn-heal',
        name: 'Burn Heal',
        category: 'status-cures',
        effect: 'Cures a burn.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/burn-heal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Heals POKéMON of a burn.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It heals a single Pokémon that is suffering from a burn.',
            },
        ],
    },
    'ice-heal': {
        slug: 'ice-heal',
        name: 'Ice Heal',
        category: 'status-cures',
        effect: 'Cures freezing.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/ice-heal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Defrosts a frozen POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It defrosts a Pokémon that has been frozen solid.',
            },
        ],
    },
    awakening: {
        slug: 'awakening',
        name: 'Awakening',
        category: 'status-cures',
        effect: 'Cures sleep.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/awakening.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Awakens a sleeping POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It awakens a Pokémon from the clutches of sleep.',
            },
        ],
    },
    'paralyze-heal': {
        slug: 'paralyze-heal',
        name: 'Paralyze Heal',
        category: 'status-cures',
        effect: 'Cures paralysis.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/paralyze-heal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Heals a paralyzed POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It eliminates paralysis from a single Pokémon.',
            },
        ],
    },
    'full-heal': {
        slug: 'full-heal',
        name: 'Full Heal',
        category: 'status-cures',
        effect: 'Cures any status ailment and confusion.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/full-heal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Heals all the status problems of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A spray-type medicine. It heals all the status problems of a single Pokémon.',
            },
        ],
    },
    'heal-powder': {
        slug: 'heal-powder',
        name: 'Heal Powder',
        category: 'status-cures',
        effect: 'Cures any status ailment, but lowers happiness.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/heal-powder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A bitter powder that heals all status problems.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very bitter medicine powder. It heals all the status problems of a single Pokémon.',
            },
        ],
    },
    'lava-cookie': {
        slug: 'lava-cookie',
        name: 'Lava Cookie',
        category: 'status-cures',
        effect: 'Cures any status ailment and confusion.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/lava-cookie.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A local specialty that heals all status problems.',
            },
            {
                fromGeneration: 4,
                description:
                    "Lavaridge Town's local specialty. It heals all the status problems of one Pokémon.",
            },
        ],
    },
    'old-gateau': {
        slug: 'old-gateau',
        name: 'Old Gateau',
        category: 'status-cures',
        effect: 'Cures any status ailment and confusion.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/old-gateau.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    "Old Chateau's hidden specialty. It heals all the status problems of a single Pokémon.",
            },
        ],
    },
    'card-key': {
        slug: 'card-key',
        name: 'Card Key',
        category: 'plot-advancement',
        effect: "A card-type key that unlocks doors in Silph Co.'s Head Office in Saffron City.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/card-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A card-type key that unlocks doors in Silph Co.'s Head Office in Saffron City.",
            },
        ],
    },
    casteliacone: {
        slug: 'casteliacone',
        name: 'Casteliacone',
        category: 'status-cures',
        effect: 'Cures any status ailment and confusion.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/casteliacone.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    "Castelia City's specialty, soft-serve ice cream. It heals all the status problems of a single Pokémon.",
            },
        ],
    },
    'tiny-mushroom': {
        slug: 'tiny-mushroom',
        name: 'Tiny Mushroom',
        category: 'loot',
        effect: 'Fire Red and Leaf Green: Trade two for prior Level-up moves. Sell for 250 Pokédollars, or to Hungry Maid for 500 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/tiny-mushroom.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A plain, ordinary mushroom. Can be sold cheaply.',
            },
            {
                fromGeneration: 4,
                description:
                    'A small and rare mushroom. It is quite popular among certain maniacal fan segments.',
            },
            {
                fromGeneration: 5,
                description:
                    'A small and rare mushroom. It is sought after by collectors.',
            },
        ],
    },
    'big-mushroom': {
        slug: 'big-mushroom',
        name: 'Big Mushroom',
        category: 'loot',
        effect: 'Fire Red and Leaf Green: Trade for prior Level-up moves. Sell for 2500 Pokédollars, or to Hungry Maid for 5000 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/big-mushroom.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A rare mushroom that would sell at a high price.',
            },
            {
                fromGeneration: 4,
                description:
                    'A large and rare mushroom. It is very popular among certain maniacal fan segments.',
            },
            {
                fromGeneration: 5,
                description:
                    'A large and rare mushroom. It is sought after by collectors.',
            },
        ],
    },
    pearl: {
        slug: 'pearl',
        name: 'Pearl',
        category: 'loot',
        effect: 'Sell for 700 Pokédollars, or to Ore Collector for 1400 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/pearl.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A pretty pearl. Can be sold cheaply.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat-small pearl that sparkles in a pretty silver color. It can be sold cheaply to shops.',
            },
        ],
    },
    'big-pearl': {
        slug: 'big-pearl',
        name: 'Big Pearl',
        category: 'loot',
        effect: 'Sell for 3750 Pokédollars, or to Ore Collector for 7500 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/big-pearl.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A lovely large pearl that would sell at a high price.',
            },
            {
                fromGeneration: 4,
                description:
                    'A quite-large pearl that sparkles in a pretty silver color. It can be sold at a high price to shops.',
            },
        ],
    },
    stardust: {
        slug: 'stardust',
        name: 'Stardust',
        category: 'loot',
        effect: 'Sell for 1000 Pokédollars, or to Ore Collector for 2000 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/stardust.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Beautiful red sand. Can be sold at a high price.',
            },
            {
                fromGeneration: 4,
                description:
                    'Lovely, red-colored sand with a loose, silky feel. It can be sold at a high price to shops.',
            },
        ],
    },
    'ss-ticket': {
        slug: 'ss-ticket',
        name: 'S.S. Ticket',
        category: 'plot-advancement',
        effect: 'The ticket required for sailing on the ferry S.S. Anne. It has a drawing of a ship on it.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/ss-ticket.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'The ticket required for sailing on the ferry S.S. Anne. It has a drawing of a ship on it.',
            },
        ],
    },
    'star-piece': {
        slug: 'star-piece',
        name: 'Star Piece',
        category: 'loot',
        effect: 'Platinum: Trade for one of each color Shard. Black and White: Trade for PP Up. Sell for 4900 Pokédollars, or to Ore Collector for 9800 Pokédollars.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/star-piece.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A red gem shard. It would sell for a very high price.',
            },
            {
                fromGeneration: 4,
                description:
                    'A shard of a pretty gem that sparkles in a red color. It can be sold at a high price to shops.',
            },
        ],
    },
    nugget: {
        slug: 'nugget',
        name: 'Nugget',
        category: 'loot',
        effect: 'Sell for 5000 Pokédollars, or to Ore Collector for 10000 Pokédollars.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/nugget.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A nugget of pure gold. Can be sold at a high price.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nugget of pure gold that gives off a lustrous gleam. It can be sold at a high price to shops.',
            },
        ],
    },
    'rare-bone': {
        slug: 'rare-bone',
        name: 'Rare Bone',
        category: 'loot',
        effect: 'Sell for 5000 Pokédollars, or to Bone Man for 10000 Pokédollars.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/rare-bone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A bone that is extremely valuable for Pokémon archaeology. It can be sold for a high price to shops.',
            },
            {
                fromGeneration: 5,
                description:
                    'A bone that is extremely valuable for Pokémon archeology. It can be sold for a high price to shops.',
            },
        ],
    },
    'pretty-wing': {
        slug: 'pretty-wing',
        name: 'Pretty Wing',
        category: 'loot',
        effect: 'Sell for 100 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/pretty-wing.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    "Though this feather is beautiful, it's just a regular feather and has no effect on Pokémon.",
            },
        ],
    },
    'balm-mushroom': {
        slug: 'balm-mushroom',
        name: 'Balm Mushroom',
        category: 'loot',
        effect: 'Sell to Hungry Maid for 25000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/balm-mushroom.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A rare mushroom which gives off a nice fragrance. A maniac will buy it for a high price.',
            },
        ],
    },
    'big-nugget': {
        slug: 'big-nugget',
        name: 'Big Nugget',
        category: 'loot',
        effect: 'Sell to Ore Collector for 30000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/big-nugget.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A big nugget of pure gold that gives off a lustrous gleam. A maniac will buy it for a high price.',
            },
        ],
    },
    'pearl-string': {
        slug: 'pearl-string',
        name: 'Pearl String',
        category: 'loot',
        effect: 'Sell to Ore Collector for 25000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/pearl-string.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'Very large pearls that sparkle in a pretty silver color. A maniac will buy them for a high price.',
            },
        ],
    },
    'comet-shard': {
        slug: 'comet-shard',
        name: 'Comet Shard',
        category: 'loot',
        effect: 'Sell to Ore Collector for 60000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/comet-shard.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A shard which fell to the ground when a comet approached. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-copper': {
        slug: 'relic-copper',
        name: 'Relic Copper',
        category: 'loot',
        effect: 'Sell to Villa Owner for 1000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-copper.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A copper coin used in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-silver': {
        slug: 'relic-silver',
        name: 'Relic Silver',
        category: 'loot',
        effect: 'Sell to Villa Owner 5000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-silver.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A silver coin used in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-gold': {
        slug: 'relic-gold',
        name: 'Relic Gold',
        category: 'loot',
        effect: 'Sell to Villa Owner 10000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-gold.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A gold coin used in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-vase': {
        slug: 'relic-vase',
        name: 'Relic Vase',
        category: 'loot',
        effect: 'Sell to Villa Owner 50000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-vase.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A vase made in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-band': {
        slug: 'relic-band',
        name: 'Relic Band',
        category: 'loot',
        effect: 'Sell to Villa Owner for 100000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-band.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A bracelet made in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-statue': {
        slug: 'relic-statue',
        name: 'Relic Statue',
        category: 'loot',
        effect: 'Sell to Villa Owner 200000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-statue.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A stone figure made in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'relic-crown': {
        slug: 'relic-crown',
        name: 'Relic Crown',
        category: 'loot',
        effect: 'Sell to Villa Owner for 300000 Pokédollars.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/relic-crown.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A crown made in a civilization about 3,000 years ago. A maniac will buy it for a high price.',
            },
        ],
    },
    'razz-berry': {
        slug: 'razz-berry',
        name: 'Razz Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/razz-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow RAZZ.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Razz Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'bluk-berry': {
        slug: 'bluk-berry',
        name: 'Bluk Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/bluk-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow BLUK.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Bluk Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'nanab-berry': {
        slug: 'nanab-berry',
        name: 'Nanab Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/nanab-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow NANAB.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Nanab Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'wepear-berry': {
        slug: 'wepear-berry',
        name: 'Wepear Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/wepear-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow WEPEAR.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Wepear Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'pinap-berry': {
        slug: 'pinap-berry',
        name: 'Pinap Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/pinap-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow PINAP.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Pinap Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'pomeg-berry': {
        slug: 'pomeg-berry',
        name: 'Pomeg Berry',
        category: 'effort-drop',
        effect: 'Drops HP Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/pomeg-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow POMEG.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base HP.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base HP.',
            },
        ],
    },
    'kelpsy-berry': {
        slug: 'kelpsy-berry',
        name: 'Kelpsy Berry',
        category: 'effort-drop',
        effect: 'Drops Attack Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/kelpsy-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow KELPSY.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base Attack stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base Attack stat.',
            },
        ],
    },
    'qualot-berry': {
        slug: 'qualot-berry',
        name: 'Qualot Berry',
        category: 'effort-drop',
        effect: 'Drops Defense Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/qualot-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow QUALOT.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base Defense stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base Defense stat.',
            },
        ],
    },
    'hondew-berry': {
        slug: 'hondew-berry',
        name: 'Hondew Berry',
        category: 'effort-drop',
        effect: 'Drops Special Attack Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hondew-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow HONDEW.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base Sp. Atk stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base Sp. Atk stat.',
            },
        ],
    },
    'grepa-berry': {
        slug: 'grepa-berry',
        name: 'Grepa Berry',
        category: 'effort-drop',
        effect: 'Drops Special Defense Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/grepa-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow GREPA.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base Sp. Def stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base Sp. Def stat.',
            },
        ],
    },
    'tamato-berry': {
        slug: 'tamato-berry',
        name: 'Tamato Berry',
        category: 'effort-drop',
        effect: 'Drops Speed Effort Values by 10 and raises happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tamato-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow TAMATO.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Using it on a Pokémon makes it more friendly, but it also lowers its base Speed stat.',
            },
            {
                fromGeneration: 5,
                description:
                    'Using it on a Pokémon makes it more friendly, but it also lowers its base Speed stat.',
            },
        ],
    },
    'cornn-berry': {
        slug: 'cornn-berry',
        name: 'Cornn Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/cornn-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow CORNN.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Cornn Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'magost-berry': {
        slug: 'magost-berry',
        name: 'Magost Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/magost-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow MAGOST.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Magost Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'rabuta-berry': {
        slug: 'rabuta-berry',
        name: 'Rabuta Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/rabuta-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow RABUTA.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Rabuta Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'nomel-berry': {
        slug: 'nomel-berry',
        name: 'Nomel Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/nomel-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow NOMEL.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Nomel Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'spelon-berry': {
        slug: 'spelon-berry',
        name: 'Spelon Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/spelon-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow SPELON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Spelon Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'pamtre-berry': {
        slug: 'pamtre-berry',
        name: 'Pamtre Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/pamtre-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow PAMTRE.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Pamtre Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'watmel-berry': {
        slug: 'watmel-berry',
        name: 'Watmel Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/watmel-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow WATMEL.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Watmel Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'durin-berry': {
        slug: 'durin-berry',
        name: 'Durin Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/durin-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow DURIN.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Durin Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'belue-berry': {
        slug: 'belue-berry',
        name: 'Belue Berry',
        category: 'baking-only',
        effect: 'Used for creating PokéBlocks and Poffins.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/belue-berry.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'POKéBLOCK ingredient. Plant in loamy soil to grow BELUE.',
            },
            {
                fromGeneration: 4,
                description:
                    'A Poffin ingredient. Bury it in soft soil to grow a Belue Plant.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Berry which is very rare in the Unova region. A maniac will buy it for a high price.',
            },
        ],
    },
    'vs-recorder': {
        slug: 'vs-recorder',
        name: 'Vs. Recorder',
        category: 'gameplay',
        effect: 'Records wireless, Wi-Fi, or Battle Frontier battles, and stores points.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/vs-recorder.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An amazing device that can record a battle either between friends or at a special battle facility.',
            },
        ],
    },
    bicycle: {
        slug: 'bicycle',
        name: 'Bicycle',
        category: 'gameplay',
        effect: 'Use for fast transit.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/bicycle.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A folding bicycle that is faster than the RUNNING SHOES.',
            },
            {
                fromGeneration: 4,
                description:
                    'A folding Bicycle that enables much faster movement than the Running Shoes.',
            },
        ],
    },
    'coin-case': {
        slug: 'coin-case',
        name: 'Coin Case',
        category: 'gameplay',
        effect: 'Holds coins for the Game Corner.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/coin-case.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A case that holds up to 9,999 COINS.',
            },
            {
                fromGeneration: 4,
                description:
                    'A case for holding Coins obtained at the Game Corner. It holds up to 50,000 Coins.',
            },
            {
                fromGeneration: 5,
                description:
                    'A case for holding coins obtained at the Game Corner. It holds up to 50,000 coins.',
            },
        ],
    },
    'fame-checker': {
        slug: 'fame-checker',
        name: 'Fame Checker',
        category: 'gameplay',
        effect: 'Records information about famous people.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/fame-checker.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A handy device that records information about famous people on a mobile phone.',
            },
        ],
    },
    'fashion-case': {
        slug: 'fashion-case',
        name: 'Fashion Case',
        category: 'gameplay',
        effect: 'Holds Pokémon Accessories for use in Contests.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/fashion-case.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fancy case for the tidy and organized storage of colorful Pokémon Accessories.',
            },
            {
                fromGeneration: 5,
                description:
                    'A lovely case to store colorful Props for your Pokémon to wear in a musical.',
            },
        ],
    },
    'galactic-key': {
        slug: 'galactic-key',
        name: 'Galactic Key',
        category: 'plot-advancement',
        effect: 'Grants access to Galactic HQ in Veilstone City.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/galactic-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A card key for disengaging security systems in the Galactic HQ. Losing it can result in punishment, apparently.',
            },
        ],
    },
    'gold-teeth': {
        slug: 'gold-teeth',
        name: 'Gold Teeth',
        category: 'plot-advancement',
        effect: "A set of false teeth lost by the Safari Zone's Warden. It makes his smile sparkle.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/gold-teeth.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A set of false teeth lost by the Safari Zone's Warden. It makes his smile sparkle.",
            },
        ],
    },
    'good-rod': {
        slug: 'good-rod',
        name: 'Good Rod',
        category: 'gameplay',
        effect: 'Used to catch Pokémon in bodies of water.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/good-rod.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A decent fishing rod for catching wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A new, good-quality fishing rod. Use it by any body of water to fish for wild aquatic Pokémon.',
            },
        ],
    },
    journal: {
        slug: 'journal',
        name: 'Journal',
        category: 'gameplay',
        effect: 'Records prior significant activities the player took.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/journal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A notebook that keeps a day-to-day record of your adventure so far. ',
            },
        ],
    },
    'old-charm': {
        slug: 'old-charm',
        name: 'Old Charm',
        category: 'plot-advancement',
        effect: "Trade to Cynthia's grandmother in Celestic Town for HM04 (Surf).",
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/old-charm.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'An ancient good-luck charm made of Pokémon bones to be taken to the elder of Celestic Town.',
            },
        ],
    },
    'old-rod': {
        slug: 'old-rod',
        name: 'Old Rod',
        category: 'gameplay',
        effect: 'Used to catch Pokémon in bodies of water.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/old-rod.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Use by any body of water to fish for wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'An old and beat-up fishing rod. Use it by any body of water to fish for wild aquatic Pokémon.',
            },
        ],
    },
    parcel: {
        slug: 'parcel',
        name: 'Parcel',
        category: 'plot-advancement',
        effect: "Given to the trainer's rival in Jubilife City. Contains Town Maps.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/parcel.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A parcel entrusted in your care. You are supposed to deliver it to your childhood friend who left Twinleaf Town.',
            },
        ],
    },
    'poffin-case': {
        slug: 'poffin-case',
        name: 'Poffin Case',
        category: 'gameplay',
        effect: 'Holds Poffins.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/poffin-case.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'A case for storing Poffin cooked from Berries. ',
            },
        ],
    },
    'poke-flute': {
        slug: 'poke-flute',
        name: 'Poké Flute',
        category: 'plot-advancement',
        effect: 'A flute that is said to instantly awaken any Pokémon. It has a lovely tone.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/poke-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A flute that is said to instantly awaken any Pokémon. It has a lovely tone.',
            },
        ],
    },
    'poke-radar': {
        slug: 'poke-radar',
        name: 'Poké Radar',
        category: 'gameplay',
        effect: 'Use to track down rare or shiny Pokémon. 50 steps to recharge.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/poke-radar.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A tool that can search out Pokémon that are hiding in grass. Its battery is recharged as you walk.',
            },
        ],
    },
    'seal-case': {
        slug: 'seal-case',
        name: 'Seal Case',
        category: 'gameplay',
        effect: 'Stores Seals that can be applied to Poké Ball capsules.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/seal-case.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A case for storing Seals that can be applied to the capsule cases of Poké Balls.',
            },
            {
                fromGeneration: 5,
                description:
                    'A case for storing Seals that can be applied to the Capsule cases of Poké Balls.',
            },
        ],
    },
    'secret-key': {
        slug: 'secret-key',
        name: 'Secret Key',
        category: 'event-items',
        effect: "Gen IV: The key to Rotom's appliance room. Gen III: The key to Cinnabar Gym.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/secret-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: "The key to the CINNABAR ISLAND GYM's entrance.",
            },
            {
                fromGeneration: 4,
                description:
                    'A high-tech key that has to be used at a specific location. It emits a special electric signal to open a door.',
            },
        ],
    },
    'secret-potion': {
        slug: 'secret-potion',
        name: 'Secret Potion',
        category: 'plot-advancement',
        effect: 'Used to heal the Ampharos at the top of Olivine Lighthouse.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/secret-potion.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fantastic medicine dispensed by the pharmacy in Cianwood City. It fully heals a Pokémon of any ailment.',
            },
        ],
    },
    sprayduck: {
        slug: 'sprayduck',
        name: 'Sprayduck',
        category: 'gameplay',
        effect: 'Used to water berries.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/sprayduck.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A watering can shaped like a PSYDUCK. It helps promote healthy growth of Berries planted in soft soil.',
            },
            {
                fromGeneration: 5,
                description:
                    'A watering can shaped like a Psyduck. It helps promote healthy growth of Berries planted in soft soil.',
            },
        ],
    },
    'suite-key': {
        slug: 'suite-key',
        name: 'Suite Key',
        category: 'event-items',
        effect: 'Opens a locked building in the Lakeside Resort.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/suite-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A key to one of the suites at the luxury hotel by a lake. For some odd reason, it often disappears.',
            },
        ],
    },
    'super-rod': {
        slug: 'super-rod',
        name: 'Super Rod',
        category: 'gameplay',
        effect: 'Used to catch Pokémon in bodies of water.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/super-rod.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'The best fishing rod for catching wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'An awesome, high-tech fishing rod. Use it by any body of water to fish for wild aquatic Pokémon.',
            },
        ],
    },
    tea: {
        slug: 'tea',
        name: 'Tea',
        category: 'plot-advancement',
        effect: 'Grants access to Saffron City.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tea.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A thirst-quenching tea prepared by an old lady.',
            },
        ],
    },
    'town-map': {
        slug: 'town-map',
        name: 'Town Map',
        category: 'gameplay',
        effect: 'Use to see the overworld map.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/town-map.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Can be viewed anytime. Shows your present location.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very convenient map that can be viewed anytime. It even shows your present location.',
            },
        ],
    },
    'vs-seeker': {
        slug: 'vs-seeker',
        name: 'VS Seeker',
        category: 'gameplay',
        effect: 'Allows rebattling of on-screen trainers. 100 steps to recharge.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/vs-seeker.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A rechargeable unit that flags battle-ready TRAINERS.',
            },
            {
                fromGeneration: 4,
                description:
                    'A device that indicates Trainers who want to battle. Its battery charges while you walk.',
            },
        ],
    },
    'works-key': {
        slug: 'works-key',
        name: 'Works Key',
        category: 'plot-advancement',
        effect: 'Grants access to Valley Windworks.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/works-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A large key for operating the doors of the Valley Windworks in the canyon. It was held by a Team Galactic Grunt.',
            },
        ],
    },
    'flash-cannon': {
        slug: 'flash-cannon',
        name: 'Flash Cannon',
        category: 'all-machines',
        effect: 'Teaches Flash Cannon to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-steel.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Flash Cannon to a compatible Pokémon.',
            },
        ],
    },
    surf: {
        slug: 'surf',
        name: 'Surf',
        category: 'all-machines',
        effect: 'Teaches Surf to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Surf to a compatible Pokémon.',
            },
        ],
    },
    return: {
        slug: 'return',
        name: 'Return',
        category: 'all-machines',
        effect: 'Teaches Return to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Return to a compatible Pokémon.',
            },
        ],
    },
    captivate: {
        slug: 'captivate',
        name: 'Captivate',
        category: 'all-machines',
        effect: 'Teaches Captivate to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Captivate to a compatible Pokémon.',
            },
        ],
    },
    'sleep-talk': {
        slug: 'sleep-talk',
        name: 'Sleep Talk',
        category: 'all-machines',
        effect: 'Teaches Sleep Talk to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Sleep Talk to a compatible Pokémon.',
            },
        ],
    },
    'aerial-ace': {
        slug: 'aerial-ace',
        name: 'Aerial Ace',
        category: 'all-machines',
        effect: 'Teaches Aerial Ace to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Aerial Ace to a compatible Pokémon.',
            },
        ],
    },
    flamethrower: {
        slug: 'flamethrower',
        name: 'Flamethrower',
        category: 'all-machines',
        effect: 'Teaches Flamethrower to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fire.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Flamethrower to a compatible Pokémon.',
            },
        ],
    },
    frustration: {
        slug: 'frustration',
        name: 'Frustration',
        category: 'all-machines',
        effect: 'Teaches Frustration to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Frustration to a compatible Pokémon.',
            },
        ],
    },
    snatch: {
        slug: 'snatch',
        name: 'Snatch',
        category: 'all-machines',
        effect: 'Teaches Snatch to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Snatch to a compatible Pokémon.',
            },
        ],
    },
    fly: {
        slug: 'fly',
        name: 'Fly',
        category: 'all-machines',
        effect: 'Teaches Fly to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Fly to a compatible Pokémon.',
            },
        ],
    },
    protect: {
        slug: 'protect',
        name: 'Protect',
        category: 'all-machines',
        effect: 'Teaches Protect to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Protect to a compatible Pokémon.',
            },
        ],
    },
    'sludge-bomb': {
        slug: 'sludge-bomb',
        name: 'Sludge Bomb',
        category: 'all-machines',
        effect: 'Teaches Sludge Bomb to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-poison.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Sludge Bomb to a compatible Pokémon.',
            },
        ],
    },
    'shadow-ball': {
        slug: 'shadow-ball',
        name: 'Shadow Ball',
        category: 'all-machines',
        effect: 'Teaches Shadow Ball to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ghost.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Shadow Ball to a compatible Pokémon.',
            },
        ],
    },
    rest: {
        slug: 'rest',
        name: 'Rest',
        category: 'all-machines',
        effect: 'Teaches Rest to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Rest to a compatible Pokémon.',
            },
        ],
    },
    scald: {
        slug: 'scald',
        name: 'Scald',
        category: 'all-machines',
        effect: 'Teaches Scald to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Scald to a compatible Pokémon.',
            },
        ],
    },
    'iron-tail': {
        slug: 'iron-tail',
        name: 'Iron Tail',
        category: 'all-machines',
        effect: 'Teaches Iron Tail to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-steel.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Iron Tail to a compatible Pokémon.',
            },
        ],
    },
    strength: {
        slug: 'strength',
        name: 'Strength',
        category: 'all-machines',
        effect: 'Teaches Strength to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Strength to a compatible Pokémon.',
            },
        ],
    },
    'hidden-power': {
        slug: 'hidden-power',
        name: 'Hidden Power',
        category: 'all-machines',
        effect: 'Teaches Hidden Power to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Hidden Power to a compatible Pokémon.',
            },
        ],
    },
    facade: {
        slug: 'facade',
        name: 'Facade',
        category: 'all-machines',
        effect: 'Teaches Facade to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Facade to a compatible Pokémon.',
            },
        ],
    },
    thunder: {
        slug: 'thunder',
        name: 'Thunder',
        category: 'all-machines',
        effect: 'Teaches Thunder to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Thunder to a compatible Pokémon.',
            },
        ],
    },
    'fire-blast': {
        slug: 'fire-blast',
        name: 'Fire Blast',
        category: 'all-machines',
        effect: 'Teaches Fire Blast to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fire.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Fire Blast to a compatible Pokémon.',
            },
        ],
    },
    'dragon-claw': {
        slug: 'dragon-claw',
        name: 'Dragon Claw',
        category: 'all-machines',
        effect: 'Teaches Dragon Claw to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-dragon.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Dragon Claw to a compatible Pokémon.',
            },
        ],
    },
    'rock-polish': {
        slug: 'rock-polish',
        name: 'Rock Polish',
        category: 'all-machines',
        effect: 'Teaches Rock Polish to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Rock Polish to a compatible Pokémon.',
            },
        ],
    },
    'shadow-claw': {
        slug: 'shadow-claw',
        name: 'Shadow Claw',
        category: 'all-machines',
        effect: 'Teaches Shadow Claw to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-ghost.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Shadow Claw to a compatible Pokémon.',
            },
        ],
    },
    substitute: {
        slug: 'substitute',
        name: 'Substitute',
        category: 'all-machines',
        effect: 'Teaches Substitute to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Substitute to a compatible Pokémon.',
            },
        ],
    },
    'focus-punch': {
        slug: 'focus-punch',
        name: 'Focus Punch',
        category: 'all-machines',
        effect: 'Teaches Focus Punch to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Focus Punch to a compatible Pokémon.',
            },
        ],
    },
    'brick-break': {
        slug: 'brick-break',
        name: 'Brick Break',
        category: 'all-machines',
        effect: 'Teaches Brick Break to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Brick Break to a compatible Pokémon.',
            },
        ],
    },
    flash: {
        slug: 'flash',
        name: 'Flash',
        category: 'all-machines',
        effect: 'Teaches Flash to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Flash to a compatible Pokémon.',
                sprite: '/items/hm-normal.png',
            },
            {
                fromGeneration: 4,
                description: 'Teaches Flash to a compatible Pokémon.',
            },
        ],
    },
    'rock-smash': {
        slug: 'rock-smash',
        name: 'Rock Smash',
        category: 'all-machines',
        effect: 'Teaches Rock Smash to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Rock Smash to a compatible Pokémon.',
            },
        ],
    },
    'giga-drain': {
        slug: 'giga-drain',
        name: 'Giga Drain',
        category: 'all-machines',
        effect: 'Teaches Giga Drain to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-grass.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Giga Drain to a compatible Pokémon.',
            },
        ],
    },
    'steel-wing': {
        slug: 'steel-wing',
        name: 'Steel Wing',
        category: 'all-machines',
        effect: 'Teaches Steel Wing to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-steel.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Steel Wing to a compatible Pokémon.',
            },
        ],
    },
    'will-o-wisp': {
        slug: 'will-o-wisp',
        name: 'Will-O-Wisp',
        category: 'all-machines',
        effect: 'Teaches Will-O-Wisp to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-fire.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Will-O-Wisp to a compatible Pokémon.',
            },
        ],
    },
    'solar-beam': {
        slug: 'solar-beam',
        name: 'Solar Beam',
        category: 'all-machines',
        effect: 'Teaches Solar Beam to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-grass.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Solar Beam to a compatible Pokémon.',
            },
        ],
    },
    roost: {
        slug: 'roost',
        name: 'Roost',
        category: 'all-machines',
        effect: 'Teaches Roost to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Roost to a compatible Pokémon.',
            },
        ],
    },
    hurricane: {
        slug: 'hurricane',
        name: 'Hurricane',
        category: 'all-machines',
        effect: 'Teaches Hurricane to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Hurricane to a compatible Pokémon.',
            },
        ],
    },
    'psych-up': {
        slug: 'psych-up',
        name: 'Psych Up',
        category: 'all-machines',
        effect: 'Teaches Psych Up to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Psych Up to a compatible Pokémon.',
            },
        ],
    },
    taunt: {
        slug: 'taunt',
        name: 'Taunt',
        category: 'all-machines',
        effect: 'Teaches Taunt to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Taunt to a compatible Pokémon.',
            },
        ],
    },
    'sunny-day': {
        slug: 'sunny-day',
        name: 'Sunny Day',
        category: 'all-machines',
        effect: 'Teaches Sunny Day to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fire.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Sunny Day to a compatible Pokémon.',
            },
        ],
    },
    safeguard: {
        slug: 'safeguard',
        name: 'Safeguard',
        category: 'all-machines',
        effect: 'Teaches Safeguard to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Safeguard to a compatible Pokémon.',
            },
        ],
    },
    toxic: {
        slug: 'toxic',
        name: 'Toxic',
        category: 'all-machines',
        effect: 'Teaches Toxic to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-poison.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Toxic to a compatible Pokémon.',
            },
        ],
    },
    'bug-buzz': {
        slug: 'bug-buzz',
        name: 'Bug Buzz',
        category: 'all-machines',
        effect: 'Teaches Bug Buzz to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-bug.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Bug Buzz to a compatible Pokémon.',
            },
        ],
    },
    'poison-jab': {
        slug: 'poison-jab',
        name: 'Poison Jab',
        category: 'all-machines',
        effect: 'Teaches Poison Jab to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-poison.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Poison Jab to a compatible Pokémon.',
            },
        ],
    },
    fling: {
        slug: 'fling',
        name: 'Fling',
        category: 'all-machines',
        effect: 'Teaches Fling to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Fling to a compatible Pokémon.',
            },
        ],
    },
    'calm-mind': {
        slug: 'calm-mind',
        name: 'Calm Mind',
        category: 'all-machines',
        effect: 'Teaches Calm Mind to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Calm Mind to a compatible Pokémon.',
            },
        ],
    },
    defog: {
        slug: 'defog',
        name: 'Defog',
        category: 'all-machines',
        effect: 'Teaches Defog to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/hm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Defog to a compatible Pokémon.',
            },
        ],
    },
    'wild-charge': {
        slug: 'wild-charge',
        name: 'Wild Charge',
        category: 'all-machines',
        effect: 'Teaches Wild Charge to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Wild Charge to a compatible Pokémon.',
            },
        ],
    },
    'light-screen': {
        slug: 'light-screen',
        name: 'Light Screen',
        category: 'all-machines',
        effect: 'Teaches Light Screen to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Light Screen to a compatible Pokémon.',
            },
        ],
    },
    reflect: {
        slug: 'reflect',
        name: 'Reflect',
        category: 'all-machines',
        effect: 'Teaches Reflect to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Reflect to a compatible Pokémon.',
            },
        ],
    },
    'thunder-wave': {
        slug: 'thunder-wave',
        name: 'Thunder Wave',
        category: 'all-machines',
        effect: 'Teaches Thunder Wave to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Thunder Wave to a compatible Pokémon.',
            },
        ],
    },
    thunderbolt: {
        slug: 'thunderbolt',
        name: 'Thunderbolt',
        category: 'all-machines',
        effect: 'Teaches Thunderbolt to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Thunderbolt to a compatible Pokémon.',
            },
        ],
    },
    'shock-wave': {
        slug: 'shock-wave',
        name: 'Shock Wave',
        category: 'all-machines',
        effect: 'Teaches Shock Wave to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Shock Wave to a compatible Pokémon.',
            },
        ],
    },
    embargo: {
        slug: 'embargo',
        name: 'Embargo',
        category: 'all-machines',
        effect: 'Teaches Embargo to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Embargo to a compatible Pokémon.',
            },
        ],
    },
    'dark-pulse': {
        slug: 'dark-pulse',
        name: 'Dark Pulse',
        category: 'all-machines',
        effect: 'Teaches Dark Pulse to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Dark Pulse to a compatible Pokémon.',
            },
        ],
    },
    'giga-impact': {
        slug: 'giga-impact',
        name: 'Giga Impact',
        category: 'all-machines',
        effect: 'Teaches Giga Impact to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Giga Impact to a compatible Pokémon.',
            },
        ],
    },
    'double-team': {
        slug: 'double-team',
        name: 'Double Team',
        category: 'all-machines',
        effect: 'Teaches Double Team to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Double Team to a compatible Pokémon.',
            },
        ],
    },
    'dazzling-gleam': {
        slug: 'dazzling-gleam',
        name: 'Dazzling Gleam',
        category: 'all-machines',
        effect: 'Teaches Dazzling Gleam to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-fairy.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Dazzling Gleam to a compatible Pokémon.',
            },
        ],
    },
    'water-pulse': {
        slug: 'water-pulse',
        name: 'Water Pulse',
        category: 'all-machines',
        effect: 'Teaches Water Pulse to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Water Pulse to a compatible Pokémon.',
            },
        ],
    },
    roar: {
        slug: 'roar',
        name: 'Roar',
        category: 'all-machines',
        effect: 'Teaches Roar to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Roar to a compatible Pokémon.',
            },
        ],
    },
    hail: {
        slug: 'hail',
        name: 'Hail',
        category: 'all-machines',
        effect: 'Teaches Hail to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ice.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Hail to a compatible Pokémon.',
            },
        ],
    },
    'bulk-up': {
        slug: 'bulk-up',
        name: 'Bulk Up',
        category: 'all-machines',
        effect: 'Teaches Bulk Up to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Bulk Up to a compatible Pokémon.',
            },
        ],
    },
    'bullet-seed': {
        slug: 'bullet-seed',
        name: 'Bullet Seed',
        category: 'all-machines',
        effect: 'Teaches Bullet Seed to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-grass.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Bullet Seed to a compatible Pokémon.',
            },
        ],
    },
    'ice-beam': {
        slug: 'ice-beam',
        name: 'Ice Beam',
        category: 'all-machines',
        effect: 'Teaches Ice Beam to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ice.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Ice Beam to a compatible Pokémon.',
            },
        ],
    },
    blizzard: {
        slug: 'blizzard',
        name: 'Blizzard',
        category: 'all-machines',
        effect: 'Teaches Blizzard to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ice.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Blizzard to a compatible Pokémon.',
            },
        ],
    },
    'hyper-beam': {
        slug: 'hyper-beam',
        name: 'Hyper Beam',
        category: 'all-machines',
        effect: 'Teaches Hyper Beam to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Hyper Beam to a compatible Pokémon.',
            },
        ],
    },
    'rain-dance': {
        slug: 'rain-dance',
        name: 'Rain Dance',
        category: 'all-machines',
        effect: 'Teaches Rain Dance to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Rain Dance to a compatible Pokémon.',
            },
        ],
    },
    dig: {
        slug: 'dig',
        name: 'Dig',
        category: 'all-machines',
        effect: 'Teaches Dig to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ground.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Dig to a compatible Pokémon.',
            },
        ],
    },
    psychic: {
        slug: 'psychic',
        name: 'Psychic',
        category: 'all-machines',
        effect: 'Teaches Psychic to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Psychic to a compatible Pokémon.',
            },
        ],
    },
    'rock-tomb': {
        slug: 'rock-tomb',
        name: 'Rock Tomb',
        category: 'all-machines',
        effect: 'Teaches Rock Tomb to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Rock Tomb to a compatible Pokémon.',
            },
        ],
    },
    torment: {
        slug: 'torment',
        name: 'Torment',
        category: 'all-machines',
        effect: 'Teaches Torment to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Torment to a compatible Pokémon.',
            },
        ],
    },
    thief: {
        slug: 'thief',
        name: 'Thief',
        category: 'all-machines',
        effect: 'Teaches Thief to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Thief to a compatible Pokémon.',
            },
        ],
    },
    'skill-swap': {
        slug: 'skill-swap',
        name: 'Skill Swap',
        category: 'all-machines',
        effect: 'Teaches Skill Swap to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Skill Swap to a compatible Pokémon.',
            },
        ],
    },
    overheat: {
        slug: 'overheat',
        name: 'Overheat',
        category: 'all-machines',
        effect: 'Teaches Overheat to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-fire.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Overheat to a compatible Pokémon.',
            },
        ],
    },
    'focus-blast': {
        slug: 'focus-blast',
        name: 'Focus Blast',
        category: 'all-machines',
        effect: 'Teaches Focus Blast to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Focus Blast to a compatible Pokémon.',
            },
        ],
    },
    'energy-ball': {
        slug: 'energy-ball',
        name: 'Energy Ball',
        category: 'all-machines',
        effect: 'Teaches Energy Ball to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-grass.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Energy Ball to a compatible Pokémon.',
            },
        ],
    },
    'false-swipe': {
        slug: 'false-swipe',
        name: 'False Swipe',
        category: 'all-machines',
        effect: 'Teaches False Swipe to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches False Swipe to a compatible Pokémon.',
            },
        ],
    },
    endure: {
        slug: 'endure',
        name: 'Endure',
        category: 'all-machines',
        effect: 'Teaches Endure to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Endure to a compatible Pokémon.',
            },
        ],
    },
    'dragon-pulse': {
        slug: 'dragon-pulse',
        name: 'Dragon Pulse',
        category: 'all-machines',
        effect: 'Teaches Dragon Pulse to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-dragon.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Dragon Pulse to a compatible Pokémon.',
            },
        ],
    },
    'drain-punch': {
        slug: 'drain-punch',
        name: 'Drain Punch',
        category: 'all-machines',
        effect: 'Teaches Drain Punch to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-fighting.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Drain Punch to a compatible Pokémon.',
            },
        ],
    },
    payback: {
        slug: 'payback',
        name: 'Payback',
        category: 'all-machines',
        effect: 'Teaches Payback to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-dark.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Payback to a compatible Pokémon.',
            },
        ],
    },
    recycle: {
        slug: 'recycle',
        name: 'Recycle',
        category: 'all-machines',
        effect: 'Teaches Recycle to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Recycle to a compatible Pokémon.',
            },
        ],
    },
    'stone-edge': {
        slug: 'stone-edge',
        name: 'Stone Edge',
        category: 'all-machines',
        effect: 'Teaches Stone Edge to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Stone Edge to a compatible Pokémon.',
            },
        ],
    },
    avalanche: {
        slug: 'avalanche',
        name: 'Avalanche',
        category: 'all-machines',
        effect: 'Teaches Avalanche to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-ice.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Avalanche to a compatible Pokémon.',
            },
        ],
    },
    'gyro-ball': {
        slug: 'gyro-ball',
        name: 'Gyro Ball',
        category: 'all-machines',
        effect: 'Teaches Gyro Ball to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-steel.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Gyro Ball to a compatible Pokémon.',
            },
        ],
    },
    'swords-dance': {
        slug: 'swords-dance',
        name: 'Swords Dance',
        category: 'all-machines',
        effect: 'Teaches Swords Dance to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Swords Dance to a compatible Pokémon.',
            },
        ],
    },
    'stealth-rock': {
        slug: 'stealth-rock',
        name: 'Stealth Rock',
        category: 'all-machines',
        effect: 'Teaches Stealth Rock to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Stealth Rock to a compatible Pokémon.',
            },
        ],
    },
    'rock-slide': {
        slug: 'rock-slide',
        name: 'Rock Slide',
        category: 'all-machines',
        effect: 'Teaches Rock Slide to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Rock Slide to a compatible Pokémon.',
            },
        ],
    },
    'x-scissor': {
        slug: 'x-scissor',
        name: 'X-Scissor',
        category: 'all-machines',
        effect: 'Teaches X-Scissor to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-bug.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches X-Scissor to a compatible Pokémon.',
            },
        ],
    },
    'hyper-voice': {
        slug: 'hyper-voice',
        name: 'Hyper Voice',
        category: 'all-machines',
        effect: 'Teaches Hyper Voice to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Hyper Voice to a compatible Pokémon.',
            },
        ],
    },
    'grass-knot': {
        slug: 'grass-knot',
        name: 'Grass Knot',
        category: 'all-machines',
        effect: 'Teaches Grass Knot to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-grass.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Grass Knot to a compatible Pokémon.',
            },
        ],
    },
    swagger: {
        slug: 'swagger',
        name: 'Swagger',
        category: 'all-machines',
        effect: 'Teaches Swagger to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Swagger to a compatible Pokémon.',
            },
        ],
    },
    'u-turn': {
        slug: 'u-turn',
        name: 'U-turn',
        category: 'all-machines',
        effect: 'Teaches U-turn to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-bug.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches U-turn to a compatible Pokémon.',
            },
        ],
    },
    'tri-pass': {
        slug: 'tri-pass',
        name: 'Tri-Pass',
        category: 'plot-advancement',
        effect: 'A pass for ferries between One, Two, and Three Island. It has a drawing of three islands.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tri-pass.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A pass for ferries between One, Two, and Three Island. It has a drawing of three islands.',
            },
        ],
    },
    'trick-room': {
        slug: 'trick-room',
        name: 'Trick Room',
        category: 'all-machines',
        effect: 'Teaches Trick Room to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Trick Room to a compatible Pokémon.',
            },
        ],
    },
    cut: {
        slug: 'cut',
        name: 'Cut',
        category: 'all-machines',
        effect: 'Teaches Cut to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Cut to a compatible Pokémon.',
            },
        ],
    },
    waterfall: {
        slug: 'waterfall',
        name: 'Waterfall',
        category: 'all-machines',
        effect: 'Teaches Waterfall to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Waterfall to a compatible Pokémon.',
            },
        ],
    },
    'rock-climb': {
        slug: 'rock-climb',
        name: 'Rock Climb',
        category: 'all-machines',
        effect: 'Teaches Rock Climb to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/hm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Rock Climb to a compatible Pokémon.',
            },
        ],
    },
    'running-shoes': {
        slug: 'running-shoes',
        name: 'Running Shoes',
        category: 'gameplay',
        effect: 'Lets the player run.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/running-shoes.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Shoes that allow the wearer to run. Hold the B Button while moving.',
            },
        ],
    },
    honey: {
        slug: 'honey',
        name: 'Honey',
        category: 'gameplay',
        effect: 'Attracts wild Pokémon when spread on a tree.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/honey.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Sweet honey. Slather it on a tree to attract wild Pokémon.',
            },
        ],
    },
    'oval-stone': {
        slug: 'oval-stone',
        name: 'Oval Stone',
        category: 'evolution',
        effect: 'Level-up during Day on a Happiny: Holder evolves into Chansey.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/oval-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is shaped like an egg.',
            },
        ],
    },
    'sun-stone': {
        slug: 'sun-stone',
        name: 'Sun Stone',
        category: 'evolution',
        effect: 'Evolves a Cottonee into Whimsicott, a Gloom into Bellossom, a Petilil into Lilligant, or a Sunkern into Sunflora.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/sun-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is as red as the sun.',
            },
        ],
    },
    'moon-stone': {
        slug: 'moon-stone',
        name: 'Moon Stone',
        category: 'evolution',
        effect: 'Evolves a Clefairy into Clefable, a Jigglypuff into Wigglytuff, a Munna into Musharna, a Nidorina into Nidoqueen, a Nidorino into Nidoking, or a Skitty into Delcatty.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/moon-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is as black as the night sky.',
            },
        ],
    },
    'fire-stone': {
        slug: 'fire-stone',
        name: 'Fire Stone',
        category: 'evolution',
        effect: 'Evolves an Eevee into Flareon, a Growlithe into Arcanine, a Pansear into Simisear, or a Vulpix into Ninetales.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/fire-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is colored orange.',
            },
        ],
    },
    'thunder-stone': {
        slug: 'thunder-stone',
        name: 'Thunder Stone',
        category: 'evolution',
        effect: 'Evolves an Eelektrik into Eelektross, an Eevee into Jolteon, or a Pikachu into Raichu.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/thunder-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It has a thunderbolt pattern.',
            },
        ],
    },
    'water-stone': {
        slug: 'water-stone',
        name: 'Water Stone',
        category: 'evolution',
        effect: 'Evolves an Eevee into Vaporeon, a Lombre into Ludicolo, a Panpour into Simipour, a Poliwhirl into Poliwrath, a Shellder into Cloyster, or a Staryu into Starmie.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/water-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is a clear, light blue.',
            },
        ],
    },
    'leaf-stone': {
        slug: 'leaf-stone',
        name: 'Leaf Stone',
        category: 'evolution',
        effect: 'Evolves an Exeggcute into Exeggutor, a Gloom into Vileplume, a Nuzleaf into Shiftry, a Pansage into Simisage, or a Weepinbell into Victreebel.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/leaf-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Makes certain species of POKéMON evolve.',
            },
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It has a leaf pattern.',
            },
        ],
    },
    'shiny-stone': {
        slug: 'shiny-stone',
        name: 'Shiny Stone',
        category: 'evolution',
        effect: 'Evolves a Minccino into Cinccino, a Roselia into Roserade, or a Togetic into Togekiss.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/shiny-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It shines with a dazzling light.',
            },
        ],
    },
    'dusk-stone': {
        slug: 'dusk-stone',
        name: 'Dusk Stone',
        category: 'evolution',
        effect: 'Evolves a Lampent into Chandelure, a Misdreavus into Mismagius, or a Murkrow into Honchkrow.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/dusk-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It is as dark as dark can be.',
            },
        ],
    },
    'dawn-stone': {
        slug: 'dawn-stone',
        name: 'Dawn Stone',
        category: 'evolution',
        effect: 'Evolves a male Kirlia into Gallade or a female Snorunt into Froslass.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/dawn-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A peculiar stone that makes certain species of Pokémon evolve. It sparkles like eyes.',
            },
        ],
    },
    'dragon-scale': {
        slug: 'dragon-scale',
        name: 'Dragon Scale',
        category: 'evolution',
        effect: 'Traded on a Seadra: Holder evolves into Kingdra.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/dragon-scale.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A strange scale held by DRAGON- type POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A thick and tough scale. Dragon-type Pokémon may be holding this item when caught.',
            },
        ],
    },
    'up-grade': {
        slug: 'up-grade',
        name: 'Up-Grade',
        category: 'evolution',
        effect: 'Traded on a Porygon: Holder evolves into Porygon2.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/up-grade.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A peculiar box made by SILPH CO.',
            },
            {
                fromGeneration: 4,
                description:
                    'A transparent device filled with all sorts of data. It was produced by Silph Co.',
            },
        ],
    },
    protector: {
        slug: 'protector',
        name: 'Protector',
        category: 'evolution',
        effect: 'Traded on a Rhydon: Holder evolves into Rhyperior.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/protector.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A protective item of some sort. It is extremely stiff and heavy. It is loved by a certain Pokémon.',
            },
        ],
    },
    electirizer: {
        slug: 'electirizer',
        name: 'Electirizer',
        category: 'evolution',
        effect: 'Traded on an Electabuzz: Holder evolves into Electivire.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/electirizer.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A box packed with a tremendous amount of electric energy. It is loved by a certain Pokémon.',
            },
        ],
    },
    magmarizer: {
        slug: 'magmarizer',
        name: 'Magmarizer',
        category: 'evolution',
        effect: 'Traded on a Magmar: Holder evolves into Magmortar.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/magmarizer.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A box packed with a tremendous amount of magma energy. It is loved by a certain Pokémon.',
            },
        ],
    },
    'dubious-disc': {
        slug: 'dubious-disc',
        name: 'Dubious Disc',
        category: 'evolution',
        effect: 'Traded on a Porygon2: Holder evolves into Porygon-Z.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/dubious-disc.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A transparent device overflowing with dubious data. Its producer is unknown.',
            },
        ],
    },
    'reaper-cloth': {
        slug: 'reaper-cloth',
        name: 'Reaper Cloth',
        category: 'evolution',
        effect: 'Traded on a Dusclops: Holder evolves into Dusknoir.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/reaper-cloth.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A cloth imbued with horrifyingly strong spiritual energy. It is loved by a certain Pokémon.',
            },
        ],
    },
    'prism-scale': {
        slug: 'prism-scale',
        name: 'Prism Scale',
        category: 'evolution',
        effect: 'Traded on a Feebas: Holder evolves into Milotic.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/prism-scale.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A mysterious scale that evolves certain Pokémon. It shines in rainbow colors.',
            },
        ],
    },
    'ice-stone': {
        slug: 'ice-stone',
        name: 'Ice Stone',
        category: 'evolution',
        effect: 'Evolves an Alola Sandshrew into Alola Sandslash or an Alola Vulpix into Alola Ninetales.',
        introducedInGeneration: 7,
        isDangerous: false,
        sprite: '/items/ice-stone.png',
        valuesByGeneration: [
            {
                fromGeneration: 7,
                description:
                    'A peculiar stone that can make certain species of Pokémon evolve. It has an unmistakable snowflake pattern.',
            },
        ],
    },
    'master-ball': {
        slug: 'master-ball',
        name: 'Master Ball',
        category: 'poke-balls',
        effect: 'Catches a wild Pokémon every time.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/master-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'The best BALL that catches a POKéMON without fail.',
            },
            {
                fromGeneration: 4,
                description:
                    'The best Ball with the ultimate level of performance. It will catch any wild Pokémon without fail.',
            },
        ],
    },
    'ultra-ball': {
        slug: 'ultra-ball',
        name: 'Ultra Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 2×.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/ultra-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A better BALL with a higher catch rate than a GREAT BALL.',
            },
            {
                fromGeneration: 4,
                description:
                    'An ultra-performance Ball that provides a higher Pokémon catch rate than a Great Ball.',
            },
        ],
    },
    'great-ball': {
        slug: 'great-ball',
        name: 'Great Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 1.5×.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/great-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A good BALL with a higher catch rate than a POKé BALL.',
            },
            {
                fromGeneration: 4,
                description:
                    'A good, high-performance Ball that provides a higher Pokémon catch rate than a standard Poké Ball.',
            },
        ],
    },
    'poke-ball': {
        slug: 'poke-ball',
        name: 'Poké Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/poke-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A tool used for catching wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A device for catching wild Pokémon. It is thrown like a ball at the target. It is designed as a capsule system.',
            },
        ],
    },
    'safari-ball': {
        slug: 'safari-ball',
        name: 'Safari Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon in the Great Marsh or Safari Zone. Success rate is 1.5×.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/safari-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A special BALL that is used only in the SAFARI ZONE.',
            },
            {
                fromGeneration: 4,
                description:
                    'A special Poké Ball that is used only in the Great Marsh. It is decorated in a camouflage pattern.',
            },
        ],
    },
    'net-ball': {
        slug: 'net-ball',
        name: 'Net Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 3× for water and bug Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/net-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A BALL that works well on WATER- and BUG-type POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that works especially well on Water- and Bug-type Pokémon.',
            },
        ],
    },
    'dive-ball': {
        slug: 'dive-ball',
        name: 'Dive Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 3.5× when underwater, fishing, or surfing.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/dive-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A BALL that works better on POKéMON on the ocean floor.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that works especially well on Pokémon that live in the sea.',
            },
        ],
    },
    'nest-ball': {
        slug: 'nest-ball',
        name: 'Nest Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 3.9× for level 1 Pokémon, and drops steadily to 1× at level 30.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/nest-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A BALL that works better on weaker POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that works especially well on weaker Pokémon in the wild.',
            },
        ],
    },
    'repeat-ball': {
        slug: 'repeat-ball',
        name: 'Repeat Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 3× for previously-caught Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/repeat-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A BALL that works better on POKéMON caught before.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that works especially well on Pokémon species that were previously caught.',
            },
        ],
    },
    'timer-ball': {
        slug: 'timer-ball',
        name: 'Timer Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate increases by 0.1× (Gen V: 0.3×) every turn, to a max of 4×.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/timer-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'More effective as more turns are taken in battle.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Ball that becomes progressively better the more turns there are in a battle.',
            },
        ],
    },
    'luxury-ball': {
        slug: 'luxury-ball',
        name: 'Luxury Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Caught Pokémon start with 200 happiness.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/luxury-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A cozy BALL that makes POKéMON more friendly.',
            },
            {
                fromGeneration: 4,
                description:
                    'A comfortable Poké Ball that makes a caught wild Pokémon quickly grow friendly.',
            },
        ],
    },
    'premier-ball': {
        slug: 'premier-ball',
        name: 'Premier Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/premier-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A rare BALL made in commemoration of some event.',
            },
            {
                fromGeneration: 4,
                description:
                    'A somewhat rare Poké Ball that has been specially made to commemorate an event of some sort.',
            },
        ],
    },
    'dusk-ball': {
        slug: 'dusk-ball',
        name: 'Dusk Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 3.5× at night and in caves.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/dusk-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that makes it easier to catch wild Pokémon at night or in dark places like caves.',
            },
        ],
    },
    'heal-ball': {
        slug: 'heal-ball',
        name: 'Heal Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Caught Pokémon are immediately healed.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/heal-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A remedial Poké Ball that restores the caught Pokémon’s HP and eliminates any status problem.',
            },
        ],
    },
    'quick-ball': {
        slug: 'quick-ball',
        name: 'Quick Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon. Success rate is 4× (Gen V: 5×), but only on the first turn.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/quick-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A somewhat different Poké Ball that provides a better catch rate if it is used at the start of a wild encounter.',
            },
        ],
    },
    'cherish-ball': {
        slug: 'cherish-ball',
        name: 'Cherish Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/cherish-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A quite rare Poké Ball that has been specially crafted to commemorate an occasion of some sort.',
            },
        ],
    },
    'park-ball': {
        slug: 'park-ball',
        name: 'Park Ball',
        category: 'poke-balls',
        effect: 'Catches Pokémon in the Pal Park every time.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/park-ball.png',
        valuesByGeneration: [],
    },
    'helix-fossil': {
        slug: 'helix-fossil',
        name: 'Helix Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into an Omanyte.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/helix-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil of an ancient Pokémon that lived in the sea. It appears to be part of a seashell.',
            },
        ],
    },
    'dome-fossil': {
        slug: 'dome-fossil',
        name: 'Dome Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into a Kabuto.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/dome-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil of an ancient Pokémon that lived in the sea. It appears to be part of a shell.',
            },
        ],
    },
    'old-amber': {
        slug: 'old-amber',
        name: 'Old Amber',
        category: 'dex-completion',
        effect: 'Can be revived into an Aerodactyl.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/old-amber.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A piece of amber that contains the genetic material of an ancient Pokémon. It is clear with a reddish tint.',
            },
        ],
    },
    'root-fossil': {
        slug: 'root-fossil',
        name: 'Root Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into a Lileep.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/root-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil of an ancient Pokémon that lived in the sea. It appears to be part of a plant root.',
            },
        ],
    },
    'claw-fossil': {
        slug: 'claw-fossil',
        name: 'Claw Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into an Anorith.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/claw-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil of an ancient Pokémon that lived in the sea. It appears to be part of a claw.',
            },
        ],
    },
    'skull-fossil': {
        slug: 'skull-fossil',
        name: 'Skull Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into a Cranidos.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/skull-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil from a prehistoric Pokémon that lived on the land. It appears to be part of a head.',
            },
        ],
    },
    'armor-fossil': {
        slug: 'armor-fossil',
        name: 'Armor Fossil',
        category: 'dex-completion',
        effect: 'Can be revived into a Shieldon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/armor-fossil.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A fossil from a prehistoric Pokémon that lived on the land. It appears to be part of a collar.',
            },
        ],
    },
    'explorer-kit': {
        slug: 'explorer-kit',
        name: 'Explorer Kit',
        category: 'gameplay',
        effect: 'Allows visiting the Underground.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/explorer-kit.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A bag filled with convenient tools for exploring. It provides access to the Underground.',
            },
        ],
    },
    'fast-ball': {
        slug: 'fast-ball',
        name: 'Fast Ball',
        category: 'poke-balls',
        effect: '4× effectiveness on Pokémon with 100 or greater base speed. (Gen II: Roaming or Fleeing Pokémon). Made from Wht Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/fast-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poké Ball that makes it easier to catch fast Pokémon.',
            },
            {
                fromGeneration: 5,
                description:
                    'A Poké Ball that makes it easier to catch Pokémon which are quick to run away.',
            },
        ],
    },
    'level-ball': {
        slug: 'level-ball',
        name: 'Level Ball',
        category: 'poke-balls',
        effect: 'Success rate based off of fraction target Pokémon is of user’s Pokémon. Made from Red Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/level-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poké Ball for catching Pokémon that are a lower level than your own.',
            },
        ],
    },
    'lure-ball': {
        slug: 'lure-ball',
        name: 'Lure Ball',
        category: 'poke-balls',
        effect: '3× effectiveness while fishing. Made from Blu Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/lure-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poké Ball for catching Pokémon hooked by a Rod when fishing.',
            },
        ],
    },
    'heavy-ball': {
        slug: 'heavy-ball',
        name: 'Heavy Ball',
        category: 'poke-balls',
        effect: 'Has flat bonus or penalty to catch rate depending on weight class of target. Made from Blk Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/heavy-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'A Poké Ball for catching very heavy Pokémon.',
            },
        ],
    },
    'love-ball': {
        slug: 'love-ball',
        name: 'Love Ball',
        category: 'poke-balls',
        effect: '8× effectiveness on opposite sex, same species targets of the Active Pokémon. Made from Pnk Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/love-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'Poké Ball for catching Pokémon that are the opposite gender of your Pokémon.',
            },
        ],
    },
    'friend-ball': {
        slug: 'friend-ball',
        name: 'Friend Ball',
        category: 'poke-balls',
        effect: 'Caught Pokémon start with 200 happiness. Made from Grn Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/friend-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poké Ball that makes caught Pokémon more friendly.',
            },
        ],
    },
    'moon-ball': {
        slug: 'moon-ball',
        name: 'Moon Ball',
        category: 'poke-balls',
        effect: '4× effectiveness on familes of Pokémon with a Moon Stone evolution. Made from Ylw Apricorn.',
        introducedInGeneration: 2,
        isDangerous: false,
        sprite: '/items/moon-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A Poké Ball for catching Pokémon that evolve using the Moon Stone.',
            },
        ],
    },
    'sport-ball': {
        slug: 'sport-ball',
        name: 'Sport Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a Pokémon in the Bug-Catching contest in National Park. (Gen II: Park Ball)',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/sport-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A special Poké Ball for the Bug-Catching Contest.',
            },
        ],
    },
    'dream-ball': {
        slug: 'dream-ball',
        name: 'Dream Ball',
        category: 'poke-balls',
        effect: 'Catches Pokémon found in the Dream World.',
        introducedInGeneration: 5,
        isDangerous: false,
        sprite: '/items/dream-ball.png',
        valuesByGeneration: [
            {
                fromGeneration: 5,
                description:
                    'A special Poké Ball that appears out of nowhere in a bag at the Entree Forest. It can catch any Pokémon.',
            },
        ],
    },
    'beast-ball': {
        slug: 'beast-ball',
        name: 'Beast Ball',
        category: 'poke-balls',
        effect: 'Tries to catch a wild Pokémon.  Success rate is 5× for Ultra Beasts and 0.1× for all other Pokémon.',
        introducedInGeneration: 7,
        isDangerous: false,
        sprite: '/items/beast-ball.png',
        valuesByGeneration: [],
    },
    revive: {
        slug: 'revive',
        name: 'Revive',
        category: 'healing',
        effect: 'Revives a fainted Pokémon to half its max HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/revive.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Revives a fainted POKéMON with half its HP.',
            },
            {
                fromGeneration: 4,
                description:
                    'A medicine that revives a fainted Pokémon. It restores half the Pokémon’s maximum HP.',
            },
        ],
    },
    'escape-rope': {
        slug: 'escape-rope',
        name: 'Escape Rope',
        category: 'gameplay',
        effect: 'Immediately escapes from a cave or dungeon.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/escape-rope.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Use to escape instantly from a cave or a dungeon.',
            },
            {
                fromGeneration: 4,
                description:
                    'A long, durable rope. Use it to escape instantly from a cave or a dungeon.',
            },
        ],
    },
    repel: {
        slug: 'repel',
        name: 'Repel',
        category: 'gameplay',
        effect: 'Prevents weak wild Pokémon from appearing for 100 steps.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/repel.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Repels weak wild POKéMON for 100 steps.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that prevents weak wild Pokémon from appearing for 100 steps after its use.',
            },
        ],
    },
    'super-repel': {
        slug: 'super-repel',
        name: 'Super Repel',
        category: 'gameplay',
        effect: 'Prevents weak wild Pokémon from appearing for 200 steps.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/super-repel.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Repels weak wild POKéMON for 200 steps.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that prevents weak wild Pokémon from appearing for 200 steps after its use.',
            },
        ],
    },
    'max-repel': {
        slug: 'max-repel',
        name: 'Max Repel',
        category: 'gameplay',
        effect: 'Prevents weak wild Pokémon from appearing for 250 steps.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/max-repel.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Repels weak wild POKéMON for 250 steps.',
            },
            {
                fromGeneration: 4,
                description:
                    'An item that prevents weak wild Pokémon from appearing for 250 steps after its use.',
            },
        ],
    },
    'poke-doll': {
        slug: 'poke-doll',
        name: 'Poké Doll',
        category: 'gameplay',
        effect: 'Escapes from a wild battle.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/poke-doll.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Use to flee from any battle with a wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A doll that attracts Pokémon. Use it to flee from any battle with a wild Pokémon.',
            },
        ],
    },
    'hp-up': {
        slug: 'hp-up',
        name: 'HP Up',
        category: 'stat-boosts',
        effect: 'Raises HP EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/hp-up.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base HP of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base HP of a single Pokémon.',
            },
        ],
    },
    protein: {
        slug: 'protein',
        name: 'Protein',
        category: 'stat-boosts',
        effect: 'Raises Attack EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/protein.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base ATTACK stat of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base Attack stat of a single Pokémon.',
            },
        ],
    },
    iron: {
        slug: 'iron',
        name: 'Iron',
        category: 'stat-boosts',
        effect: 'Raises Defense EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/iron.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base DEFENSE stat of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base Defense stat of a single Pokémon.',
            },
        ],
    },
    calcium: {
        slug: 'calcium',
        name: 'Calcium',
        category: 'stat-boosts',
        effect: 'Raises Special Attack EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/calcium.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base SP. ATK stat of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base Sp. Atk (Special Attack) stat of a single Pokémon.',
            },
        ],
    },
    zinc: {
        slug: 'zinc',
        name: 'Zinc',
        category: 'stat-boosts',
        effect: 'Raises Special Defense EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/zinc.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base SP. DEF stat of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base Sp. Def (Special Defense) stat of a single Pokémon.',
            },
        ],
    },
    carbos: {
        slug: 'carbos',
        name: 'Carbos',
        category: 'stat-boosts',
        effect: 'Raises Speed EVs by 10, up to 100.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/carbos.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the base SPEED stat of one POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A nutritious drink for Pokémon. It raises the base Speed stat of a single Pokémon.',
            },
        ],
    },
    'revival-herb': {
        slug: 'revival-herb',
        name: 'Revival Herb',
        category: 'healing',
        effect: 'Revives a fainted Pokémon to full HP and lowers its friendship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/revival-herb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A very bitter herb that revives a fainted POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very bitter medicinal herb. It revives a fainted Pokémon, fully restoring its HP.',
            },
        ],
    },
    'natural-gift': {
        slug: 'natural-gift',
        name: 'Natural Gift',
        category: 'all-machines',
        effect: 'Teaches Natural Gift to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Natural Gift to a compatible Pokémon.',
            },
        ],
    },
    'ev-berries': {
        slug: 'ev-berries',
        name: 'EV Berries',
        category: 'gameplay',
        effect: 'A bundle of 15 each of the six EV-reducing berries.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/ev-berries.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A bundle of 15 each of the Pomeg, Kelpsy, Qualot, Hondew, Grepa and Tamato Berries, sold by the Farmer in the Solaceon Day Care.',
            },
        ],
    },
    'fluffy-tail': {
        slug: 'fluffy-tail',
        name: 'Fluffy Tail',
        category: 'gameplay',
        effect: 'Escapes from a wild battle.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/fluffy-tail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Use to flee from any battle with a wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A very long and fluffy tail. Use it to flee from any battle with a wild Pokémon.',
            },
        ],
    },
    'secret-power': {
        slug: 'secret-power',
        name: 'Secret Power',
        category: 'all-machines',
        effect: 'Teaches Secret Power to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Secret Power to a compatible Pokémon.',
            },
        ],
    },
    'room-1-key': {
        slug: 'room-1-key',
        name: 'Room 1 Key',
        category: 'plot-advancement',
        effect: 'Opens a locked door in the Abandoned Ship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/room-1-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A key that opens a door inside the ABANDONED SHIP.',
            },
        ],
    },
    'room-2-key': {
        slug: 'room-2-key',
        name: 'Room 2 Key',
        category: 'plot-advancement',
        effect: 'Opens a locked door in the Abandoned Ship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/room-2-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A key that opens a door inside the ABANDONED SHIP.',
            },
        ],
    },
    'room-4-key': {
        slug: 'room-4-key',
        name: 'Room 4 Key',
        category: 'plot-advancement',
        effect: 'Opens a locked door in the Abandoned Ship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/room-4-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A key that opens a door inside the ABANDONED SHIP.',
            },
        ],
    },
    'room-6-key': {
        slug: 'room-6-key',
        name: 'Room 6 Key',
        category: 'plot-advancement',
        effect: 'Opens a locked door in the Abandoned Ship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/room-6-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A key that opens a door inside the ABANDONED SHIP.',
            },
        ],
    },
    scanner: {
        slug: 'scanner',
        name: 'Scanner',
        category: 'plot-advancement',
        effect: 'Can be traded to Captain Stern for an evolution item.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/scanner.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A device found inside the ABANDONED SHIP.',
            },
        ],
    },
    'rare-candy': {
        slug: 'rare-candy',
        name: 'Rare Candy',
        category: 'medicine',
        effect: "Raises a Pokémon's level by one.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/rare-candy.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the level of a POKéMON by one.',
            },
        ],
    },
    'pp-up': {
        slug: 'pp-up',
        name: 'PP Up',
        category: 'medicine',
        effect: 'Raises the maximum PP of one move.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/pp-up.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the maximum PP of a selected move.',
            },
        ],
    },
    'heart-scale': {
        slug: 'heart-scale',
        name: 'Heart Scale',
        category: 'loot',
        effect: 'Can be traded to the move tutor who reteaches forgotten moves.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/heart-scale.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A lovely scale. It is coveted by collectors.',
            },
        ],
    },
    'go-goggles': {
        slug: 'go-goggles',
        name: 'Go-Goggles',
        category: 'plot-advancement',
        effect: 'Allows travel through the desert sandstorm.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/go-goggles.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'Nifty goggles that protect eyes from desert sandstorms.',
            },
        ],
    },
    'max-elixir': {
        slug: 'max-elixir',
        name: 'Max Elixir',
        category: 'medicine',
        effect: "Fully restores the PP of all of a Pokémon's moves.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/max-elixir.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: "Fully restores the PP of a POKéMON's moves.",
            },
        ],
    },
    'basement-key': {
        slug: 'basement-key',
        name: 'Basement Key',
        category: 'plot-advancement',
        effect: 'Opens the door to New Mauville.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/basement-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'The key for NEW MAUVILLE beneath MAUVILLE CITY.',
            },
        ],
    },
    'mach-bike': {
        slug: 'mach-bike',
        name: 'Mach Bike',
        category: 'gameplay',
        effect: 'A bicycle that reaches high speeds.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/mach-bike.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A folding bicycle that more than doubles foot speed.',
            },
        ],
    },
    'acro-bike': {
        slug: 'acro-bike',
        name: 'Acro Bike',
        category: 'gameplay',
        effect: 'A bicycle that can hop and do wheelies.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/acro-bike.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A folding bicycle capable of jumps and wheelies.',
            },
        ],
    },
    meteorite: {
        slug: 'meteorite',
        name: 'Meteorite',
        category: 'plot-advancement',
        effect: 'Can be traded to Professor Cozmo for a TM.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/meteorite.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A meteorite found at METEOR FALLS.',
            },
        ],
    },
    'max-ether': {
        slug: 'max-ether',
        name: 'Max Ether',
        category: 'medicine',
        effect: "Fully restores the PP of one of a Pokémon's moves.",
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/max-ether.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Fully restores the PP of a selected move.',
            },
        ],
    },
    'red-orb': {
        slug: 'red-orb',
        name: 'Red Orb',
        category: 'plot-advancement',
        effect: 'An orb tied to the legend of Groudon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/red-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A red, glowing orb said to contain an ancient power.',
            },
        ],
    },
    'blue-orb': {
        slug: 'blue-orb',
        name: 'Blue Orb',
        category: 'plot-advancement',
        effect: 'An orb tied to the legend of Kyogre.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/blue-orb.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A blue, glowing orb said to contain an ancient power.',
            },
        ],
    },
    dive: {
        slug: 'dive',
        name: 'Dive',
        category: 'all-machines',
        effect: 'Teaches Dive to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/hm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Dive to a compatible Pokémon.',
            },
        ],
    },
    'storage-key': {
        slug: 'storage-key',
        name: 'Storage Key',
        category: 'plot-advancement',
        effect: 'Opens the storage room in the Abandoned Ship.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/storage-key.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A key that opens a door inside the ABANDONED SHIP.',
            },
        ],
    },
    'max-revive': {
        slug: 'max-revive',
        name: 'Max Revive',
        category: 'medicine',
        effect: 'Revives a fainted Pokémon with full HP.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/max-revive.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Revives a fainted POKéMON with all its HP.',
            },
        ],
    },
    ether: {
        slug: 'ether',
        name: 'Ether',
        category: 'medicine',
        effect: 'Restores 10 PP of one move.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/ether.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Restores the PP of a selected move by 10.',
            },
        ],
    },
    'wailmer-pail': {
        slug: 'wailmer-pail',
        name: 'Wailmer Pail',
        category: 'gameplay',
        effect: 'Used to water berry plants.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/wailmer-pail.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A tool used for watering BERRIES and plants.',
            },
        ],
    },
    itemfinder: {
        slug: 'itemfinder',
        name: 'Itemfinder',
        category: 'gameplay',
        effect: 'Signals when a hidden item is nearby.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/itemfinder.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A device that signals an invisible item by sound.',
            },
        ],
    },
    'soot-sack': {
        slug: 'soot-sack',
        name: 'Soot Sack',
        category: 'gameplay',
        effect: 'Collects volcanic ash on Route 113.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/soot-sack.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A sack used to gather and hold volcanic ash.',
            },
        ],
    },
    sandstorm: {
        slug: 'sandstorm',
        name: 'Sandstorm',
        category: 'all-machines',
        effect: 'Teaches Sandstorm to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-rock.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Sandstorm to a compatible Pokémon.',
            },
        ],
    },
    elixir: {
        slug: 'elixir',
        name: 'Elixir',
        category: 'medicine',
        effect: 'Restores 10 PP of every move.',
        introducedInGeneration: 1,
        isDangerous: false,
        sprite: '/items/elixir.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Restores the PP of all moves by 10.',
            },
        ],
    },
    'devon-scope': {
        slug: 'devon-scope',
        name: 'Devon Scope',
        category: 'gameplay',
        effect: 'Reveals invisible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/devon-scope.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A device by DEVON that signals any unseeable POKéMON.',
            },
        ],
    },
    'red-shard': {
        slug: 'red-shard',
        name: 'Red Shard',
        category: 'loot',
        effect: 'Can be traded to the Treasure Hunter.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/red-shard.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A shard from an ancient item. Can be sold cheaply.',
            },
        ],
    },
    'blue-shard': {
        slug: 'blue-shard',
        name: 'Blue Shard',
        category: 'loot',
        effect: 'Can be traded to the Treasure Hunter.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/blue-shard.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A shard from an ancient item. Can be sold cheaply.',
            },
        ],
    },
    'yellow-shard': {
        slug: 'yellow-shard',
        name: 'Yellow Shard',
        category: 'loot',
        effect: 'Can be traded to the Treasure Hunter.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/yellow-shard.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A shard from an ancient item. Can be sold cheaply.',
            },
        ],
    },
    'green-shard': {
        slug: 'green-shard',
        name: 'Green Shard',
        category: 'loot',
        effect: 'Can be traded to the Treasure Hunter.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/green-shard.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A shard from an ancient item. Can be sold cheaply.',
            },
        ],
    },
    letter: {
        slug: 'letter',
        name: 'Letter',
        category: 'plot-advancement',
        effect: 'To be delivered to Steven.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/letter.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A letter to STEVEN from the PRESIDENT of the DEVON CORP.',
            },
        ],
    },
    attract: {
        slug: 'attract',
        name: 'Attract',
        category: 'all-machines',
        effect: 'Teaches Attract to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Attract to a compatible Pokémon.',
            },
        ],
    },
    earthquake: {
        slug: 'earthquake',
        name: 'Earthquake',
        category: 'all-machines',
        effect: 'Teaches Earthquake to a compatible Pokémon.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/tm-ground.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Teaches Earthquake to a compatible Pokémon.',
            },
        ],
    },
    explosion: {
        slug: 'explosion',
        name: 'Explosion',
        category: 'all-machines',
        effect: 'Teaches Explosion to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-normal.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Explosion to a compatible Pokémon.',
            },
        ],
    },
    'devon-goods': {
        slug: 'devon-goods',
        name: 'Devon Goods',
        category: 'plot-advancement',
        effect: 'To be returned to the Devon employee.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/devon-goods.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: "A package that contains DEVON's machine parts.",
            },
        ],
    },
    'shoal-salt': {
        slug: 'shoal-salt',
        name: 'Shoal Salt',
        category: 'loot',
        effect: 'Four of them and four Shoal Shells make a Shell Bell.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/shoal-salt.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Salt obtained from deep inside the SHOAL CAVE.',
            },
        ],
    },
    'shoal-shell': {
        slug: 'shoal-shell',
        name: 'Shoal Shell',
        category: 'loot',
        effect: 'Four of them and four Shoal Salts make a Shell Bell.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/shoal-shell.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A seashell found deep inside the SHOAL CAVE.',
            },
        ],
    },
    'pokeblock-case': {
        slug: 'pokeblock-case',
        name: 'Pokéblock Case',
        category: 'gameplay',
        effect: 'Holds Pokéblocks.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/pokeblock-case.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A case for holding Pokéblocks made with a BERRY BLENDER.',
            },
        ],
    },
    'pp-max': {
        slug: 'pp-max',
        name: 'PP Max',
        category: 'medicine',
        effect: 'Raises the maximum PP of a move to its limit.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/pp-max.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Raises the PP of a move to its maximum points.',
            },
        ],
    },
    'blue-flute': {
        slug: 'blue-flute',
        name: 'Blue Flute',
        category: 'status-cures',
        effect: 'Cures sleep.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/blue-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A glass flute that awakens sleeping POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A blue flute made from blown glass. Its melody awakens a single Pokémon from sleep.',
            },
        ],
    },
    'yellow-flute': {
        slug: 'yellow-flute',
        name: 'Yellow Flute',
        category: 'status-cures',
        effect: 'Cures confusion.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/yellow-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A glass flute that snaps POKéMON out of confusion.',
            },
            {
                fromGeneration: 4,
                description:
                    'A yellow flute made from blown glass. Its melody snaps a single Pokémon out of confusion.',
            },
        ],
    },
    'red-flute': {
        slug: 'red-flute',
        name: 'Red Flute',
        category: 'status-cures',
        effect: 'Cures attraction.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/red-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    'A glass flute that snaps POKéMON out of attraction.',
            },
            {
                fromGeneration: 4,
                description:
                    'A red flute made from blown glass. Its melody snaps a single Pokémon out of infatuation.',
            },
        ],
    },
    'white-flute': {
        slug: 'white-flute',
        name: 'White Flute',
        category: 'gameplay',
        effect: 'Doubles the wild Pokémon encounter rate.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/white-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A glass flute that lures wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A white flute made from blown glass. Its melody makes wild Pokémon more likely to appear.',
            },
        ],
    },
    'black-flute': {
        slug: 'black-flute',
        name: 'Black Flute',
        category: 'gameplay',
        effect: 'Halves the wild Pokémon encounter rate.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/black-flute.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'A glass flute that keeps away wild POKéMON.',
            },
            {
                fromGeneration: 4,
                description:
                    'A black flute made from blown glass. Its melody makes wild Pokémon less likely to appear.',
            },
        ],
    },
    'magma-emblem': {
        slug: 'magma-emblem',
        name: 'Magma Emblem',
        category: 'plot-advancement',
        effect: 'Opens the way into the Magma Hideout.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/magma-emblem.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description:
                    "A medal-like item in the same shape as TEAM MAGMA's mark.",
            },
        ],
    },
    'powder-jar': {
        slug: 'powder-jar',
        name: 'Powder Jar',
        category: 'gameplay',
        effect: 'Holds the Berry Powder made by crushing Berries.',
        introducedInGeneration: 3,
        isDangerous: false,
        sprite: '/items/powder-jar.png',
        valuesByGeneration: [
            {
                fromGeneration: 3,
                description: 'Stores BERRY POWDER made using a BERRY CRUSHER.',
            },
        ],
    },
    pluck: {
        slug: 'pluck',
        name: 'Pluck',
        category: 'all-machines',
        effect: 'Teaches Pluck to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-flying.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Pluck to a compatible Pokémon.',
            },
        ],
    },
    brine: {
        slug: 'brine',
        name: 'Brine',
        category: 'all-machines',
        effect: 'Teaches Brine to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-water.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Brine to a compatible Pokémon.',
            },
        ],
    },
    'odd-keystone': {
        slug: 'odd-keystone',
        name: 'Odd Keystone',
        category: 'loot',
        effect: 'Sell to a Poké Mart for half its price.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/odd-keystone.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description:
                    'A vital item that is needed to keep a stone tower from collapsing. Voices can be heard from it occasionally.',
            },
        ],
    },
    'silver-wind': {
        slug: 'silver-wind',
        name: 'Silver Wind',
        category: 'all-machines',
        effect: 'Teaches Silver Wind to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-bug.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Silver Wind to a compatible Pokémon.',
            },
        ],
    },
    'charge-beam': {
        slug: 'charge-beam',
        name: 'Charge Beam',
        category: 'all-machines',
        effect: 'Teaches Charge Beam to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-electric.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Charge Beam to a compatible Pokémon.',
            },
        ],
    },
    'dream-eater': {
        slug: 'dream-eater',
        name: 'Dream Eater',
        category: 'all-machines',
        effect: 'Teaches Dream Eater to a compatible Pokémon.',
        introducedInGeneration: 4,
        isDangerous: false,
        sprite: '/items/tm-psychic.png',
        valuesByGeneration: [
            {
                fromGeneration: 4,
                description: 'Teaches Dream Eater to a compatible Pokémon.',
            },
        ],
    },
};
