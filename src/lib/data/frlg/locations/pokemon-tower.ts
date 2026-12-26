import {
    pokemonTower1f,
    pokemonTower2f,
    pokemonTower3f,
    pokemonTower4f,
    pokemonTower5f,
    pokemonTower6f,
    pokemonTower7f,
} from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_TOWER: Location = {
    name: 'Pokémon Tower',
    subareas: [
        {
            name: '1F',
            map: pokemonTower1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Lavender Town',
                    width: 32,
                    x: 50.0,
                    y: 97.4,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '2F',
                    width: 32,
                    x: 94.74,
                    y: 48.05,
                },
            ],
        },
        {
            name: '2F',
            map: pokemonTower2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'rival-blue-pokemon-tower', x: 76.32, y: 29.17 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '3F',
                    width: 32,
                    x: 5.92,
                    y: 56.94,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '1F',
                    width: 32,
                    x: 94.41,
                    y: 59.72,
                },
            ],
        },
        {
            name: '3F',
            encountersKey: 'pokemon-tower-3f',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
            ],
            map: pokemonTower3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 60.53,
                    y: 13.89,
                },
            ],
            battles: [
                { battleKey: 'channeler-hope', x: 55.26, y: 23.61 },
                { battleKey: 'channeler-patricia', x: 44.74, y: 79.17 },
                { battleKey: 'channeler-carly', x: 39.47, y: 51.39 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '2F',
                    width: 32,
                    x: 5.59,
                    y: 59.38,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '4F',
                    width: 32,
                    x: 94.74,
                    y: 56.94,
                },
            ],
        },
        {
            name: '4F',
            encountersKey: 'pokemon-tower-4f',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
            ],
            map: pokemonTower4f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'awakening',
                    x: 34.21,
                    y: 63.89,
                },
                { count: 1, hidden: false, slug: 'elixir', x: 55.26, y: 63.89 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'great-ball',
                    x: 50.0,
                    y: 91.67,
                },
            ],
            battles: [
                { battleKey: 'channeler-laurel', x: 81.58, y: 40.28 },
                { battleKey: 'channeler-jody', x: 71.05, y: 73.61 },
                { battleKey: 'channeler-paula', x: 13.16, y: 68.06 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '5F',
                    width: 32,
                    x: 5.59,
                    y: 56.94,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '3F',
                    width: 32,
                    x: 94.41,
                    y: 58.33,
                },
            ],
        },
        {
            name: '5F',
            encountersKey: 'pokemon-tower-5f',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
            ],
            map: pokemonTower5f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'cleanse-tag',
                    x: 50.0,
                    y: 52.78,
                },
                { count: 1, hidden: false, slug: 'nugget', x: 23.68, y: 91.67 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-mushroom',
                    x: 28.95,
                    y: 19.44,
                },
            ],
            battles: [
                { battleKey: 'channeler-ruth', x: 50.0, y: 23.61 },
                { battleKey: 'channeler-tammy', x: 92.11, y: 40.28 },
                { battleKey: 'channeler-karina', x: 28.95, y: 68.06 },
                { battleKey: 'channeler-janae', x: 50.0, y: 90.28 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '4F',
                    width: 32,
                    x: 5.59,
                    y: 59.03,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '6F',
                    width: 32,
                    x: 94.41,
                    y: 56.94,
                },
            ],
        },
        {
            name: '6F',
            encountersKey: 'pokemon-tower-6f',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
                { method: EncounterMethod.Static, split: 'Lt. Surge' },
            ],
            map: pokemonTower6f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 18.42,
                    y: 86.11,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-accuracy',
                    x: 71.05,
                    y: 86.11,
                },
            ],
            battles: [
                { battleKey: 'channeler-angelica', x: 60.53, y: 56.94 },
                { battleKey: 'channeler-jennifer', x: 86.84, y: 34.72 },
                { battleKey: 'channeler-emilia', x: 39.47, y: 34.72 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '7F',
                    width: 32,
                    x: 42.43,
                    y: 90.97,
                },
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '5F',
                    width: 32,
                    x: 94.41,
                    y: 59.38,
                },
            ],
        },
        {
            name: '7F',
            encountersKey: 'pokemon-tower-7f',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
            ],
            map: pokemonTower7f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'soothe-bell',
                    x: 50.0,
                    y: 25.0,
                },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-pokemon-tower-1',
                    x: 39.47,
                    y: 56.94,
                },
                {
                    battleKey: 'team-rocket-grunt-m-pokemon-tower-2',
                    x: 60.53,
                    y: 45.83,
                },
                {
                    battleKey: 'team-rocket-grunt-m-pokemon-tower-3',
                    x: 39.47,
                    y: 34.72,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon Tower',
                    subarea: '6F',
                    width: 32,
                    x: 42.76,
                    y: 93.06,
                },
            ],
        },
    ],
};

export default POKEMON_TOWER;
