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
        },
        {
            name: '3F',
            encountersKey: 'pokemon-tower-3f',
            map: pokemonTower3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '4F',
            encountersKey: 'pokemon-tower-4f',
            map: pokemonTower4f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '5F',
            encountersKey: 'pokemon-tower-5f',
            map: pokemonTower5f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '6F',
            encountersKey: 'pokemon-tower-6f',
            map: pokemonTower6f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '7F',
            encountersKey: 'pokemon-tower-7f',
            map: pokemonTower7f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default POKEMON_TOWER;
