import { pokemonDayCare } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_DAY_CARE: Location = {
    name: 'Pokémon Day Care',
    map: pokemonDayCare,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [{ cost: 5000, slug: 'ev-berries' }],
            name: 'Farmer',
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Solaceon Town',
            width: 32,
            x: 53.13,
            y: 94.19,
        },
    ],
};

export default POKEMON_DAY_CARE;
