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
            battles: [
                { battleKey: 'youngster-johnson', x: 21.62, y: 24.09 },
                { battleKey: 'scientist-ted', x: 59.46, y: 70.8 },
            ],
        },
        {
            name: '2F',
            encountersKey: 'pokemon-mansion-2f',
            map: pokemonMansion2f,
            mapAnchor: MapAnchor.Center,
            battles: [{ battleKey: 'burglar-arnie', x: 13.51, y: 61.18 }],
        },
        {
            name: '3F',
            encountersKey: 'pokemon-mansion-3f',
            map: pokemonMansion3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'burglar-simon', x: 18.92, y: 53.0 },
                { battleKey: 'scientist-braydon', x: 59.46, y: 53.0 },
            ],
        },
        {
            name: 'B1F',
            encountersKey: 'pokemon-mansion-b1f',
            map: pokemonMansionB1f,
            mapAnchor: MapAnchor.Bottom,
            battles: [
                { battleKey: 'burglar-lewis', x: 54.05, y: 72.14 },
                { battleKey: 'scientist-ivan', x: 91.89, y: 37.86 },
            ],
        },
    ],
};

export default POKEMON_MANSION;
