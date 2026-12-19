import { pokemonMansion } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_MANSION: Location = {
    name: 'Pokémon Mansion',
    map: pokemonMansion,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'great-ball', x: 7.98, y: 23.93 },
        { count: 1, hidden: false, slug: 'soothe-bell', x: 22.17, y: 23.93 },
        { count: 1, hidden: true, slug: 'burn-heal', x: 36.36, y: 23.93 },
        { count: 1, hidden: false, slug: 'swagger', x: 84.26, y: 23.93 },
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
