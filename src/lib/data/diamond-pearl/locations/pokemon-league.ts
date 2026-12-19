import {
    pokemonLeague,
    pokemonLeagueLobby,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_LEAGUE: Location = {
    name: 'Pokémon League',
    subareas: [
        {
            name: 'Exterior',
            map: pokemonLeague,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'sky-plate',
                    x: 32.88,
                    y: 57.09,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Lobby',
                    width: 32,
                    x: 48.53,
                    y: 23.46,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 60.86,
                    y: 83.28,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 70.84,
                    y: 59.63,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 223',
                    width: 511,
                    x: 50,
                    y: 100.98,
                },
            ],
            encountersKey: 'sinnoh-pokemon-league',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
            ],
        },
        {
            name: 'Lobby',
            map: pokemonLeagueLobby,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'poke-ball' },
                        { cost: 600, slug: 'great-ball' },
                        { cost: 1200, slug: 'ultra-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 1200, slug: 'hyper-potion' },
                        { cost: 2500, slug: 'max-potion' },
                        { cost: 3000, slug: 'full-restore' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 250, slug: 'awakening' },
                        { cost: 250, slug: 'burn-heal' },
                        { cost: 250, slug: 'ice-heal' },
                        { cost: 600, slug: 'full-heal' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 350, slug: 'repel' },
                        { cost: 500, slug: 'super-repel' },
                        { cost: 700, slug: 'max-repel' },
                        { cost: 300, slug: 'heal-ball' },
                        { cost: 1000, slug: 'net-ball' },
                        { cost: 1000, slug: 'nest-ball' },
                        { cost: 1000, slug: 'dusk-ball' },
                        { cost: 1000, slug: 'quick-ball' },
                        { cost: 1000, slug: 'timer-ball' },
                        { cost: 1000, slug: 'repeat-ball' },
                        { cost: 1000, slug: 'luxury-ball' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            battles: [
                {
                    battleKey: 'pkmn-trainer-barry-pokemon-league-lobby',
                    x: 52.66,
                    y: 29.7,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: "Aaron's Room",
                    width: 320,
                    x: 50,
                    y: -6.06,
                },
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Exterior',
                    width: 32,
                    x: 52.5,
                    y: 94.55,
                },
            ],
        },
    ],
};

export default POKEMON_LEAGUE;
