import { solaceonTown } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_TOWN: Location = {
    name: 'Solaceon Town',
    map: solaceonTown,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Pokémon Day Care',
            width: 32,
            x: 14.84,
            y: 16.8,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 210',
            subarea: 'South',
            width: 1024,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 209',
            subarea: 'Main',
            width: 1024,
            x: 50,
            y: 101.95,
        },
        {
            height: 32,
            location: 'Solaceon Ruins',
            subarea: '1F',
            width: 32,
            x: 80.27,
            y: 48.05,
        },
    ],
};

export default SOLACEON_TOWN;
