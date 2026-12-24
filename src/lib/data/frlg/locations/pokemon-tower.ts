import {
    pokemonTower1f,
    pokemonTower2f,
    pokemonTower3f,
    pokemonTower4f,
    pokemonTower5f,
    pokemonTower6f,
    pokemonTower7f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_TOWER: Location = {
    name: 'Pokémon Tower',
    subareas: [
        {
            name: '1F',
            map: pokemonTower1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '2F',
            map: pokemonTower2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'rival-blue-pokemon-tower', x: 76.32, y: 29.17 },
            ],
        },
        {
            name: '3F',
            encountersKey: 'pokemon-tower-3f',
            map: pokemonTower3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'channeler-hope', x: 55.26, y: 23.61 },
                { battleKey: 'channeler-patricia', x: 44.74, y: 79.17 },
                { battleKey: 'channeler-carly', x: 39.47, y: 51.39 },
            ],
        },
        {
            name: '4F',
            encountersKey: 'pokemon-tower-4f',
            map: pokemonTower4f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'channeler-laurel', x: 81.58, y: 40.28 },
                { battleKey: 'channeler-jody', x: 71.05, y: 73.61 },
                { battleKey: 'channeler-paula', x: 13.16, y: 68.06 },
            ],
        },
        {
            name: '5F',
            encountersKey: 'pokemon-tower-5f',
            map: pokemonTower5f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'channeler-ruth', x: 50.0, y: 23.61 },
                { battleKey: 'channeler-tammy', x: 92.11, y: 40.28 },
                { battleKey: 'channeler-karina', x: 28.95, y: 68.06 },
                { battleKey: 'channeler-janae', x: 50.0, y: 90.28 },
            ],
        },
        {
            name: '6F',
            encountersKey: 'pokemon-tower-6f',
            map: pokemonTower6f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'channeler-angelica', x: 60.53, y: 56.94 },
                { battleKey: 'channeler-jennifer', x: 86.84, y: 34.72 },
                { battleKey: 'channeler-emilia', x: 39.47, y: 34.72 },
            ],
        },
        {
            name: '7F',
            encountersKey: 'pokemon-tower-7f',
            map: pokemonTower7f,
            mapAnchor: MapAnchor.Center,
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
        },
    ],
};

export default POKEMON_TOWER;
