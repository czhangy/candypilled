import { pokemonMansion } from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_MANSION: Location = {
    name: 'Pokémon Mansion',
    map: pokemonMansion,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'luxury-ball', x: 8.2, y: 21.2 },
        { count: 1, hidden: false, slug: 'soothe-bell', x: 22.39, y: 21.2 },
        { count: 1, hidden: false, slug: 'protein', x: 36.59, y: 21.2 },
        { count: 1, hidden: false, slug: 'swagger', x: 84.48, y: 21.2 },
    ],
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
