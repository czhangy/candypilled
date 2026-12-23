import {
    pokemonMansion1f,
    pokemonMansion2f,
    pokemonMansion3f,
    pokemonMansionB1f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_MANSION: Location = {
    name: 'Pokémon Mansion',
    subareas: [
        {
            name: '1F',
            encountersKey: 'pokemon-mansion-1f',
            map: pokemonMansion1f,
            mapAnchor: MapAnchor.Bottom,
        },
        {
            name: '2F',
            encountersKey: 'pokemon-mansion-2f',
            map: pokemonMansion2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '3F',
            encountersKey: 'pokemon-mansion-3f',
            map: pokemonMansion3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B1F',
            encountersKey: 'pokemon-mansion-b1f',
            map: pokemonMansionB1f,
            mapAnchor: MapAnchor.Bottom,
        },
    ],
};

export default POKEMON_MANSION;
