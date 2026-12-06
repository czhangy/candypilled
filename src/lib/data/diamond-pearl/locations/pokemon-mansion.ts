import { pokemonMansion } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_MANSION: Location = {
    name: 'Pokémon Mansion',
    map: pokemonMansion,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Trophy Garden', width: 32, x: 57.98, y: 5.13 },
        {
            height: 32,
            location: 'Route 212',
            subarea: 'North',
            width: 32,
            x: 57.98,
            y: 96.15,
        },
    ],
};

export default POKEMON_MANSION;
