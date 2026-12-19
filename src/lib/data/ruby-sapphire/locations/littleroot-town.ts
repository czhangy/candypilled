import { littlerootTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LITTLEROOT_TOWN: Location = {
    name: 'Littleroot Town',
    map: littlerootTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 5, hidden: false, slug: 'poke-ball', x: 37.5, y: 82.5 },
        {
            count: 1,
            gender: 'male',
            hidden: false,
            slug: 'amulet-coin',
            x: 27.5,
            y: 42.5,
        },
        {
            count: 1,
            gender: 'female',
            hidden: false,
            slug: 'amulet-coin',
            x: 72.5,
            y: 42.5,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 101',
            width: 320,
            x: 50,
            y: -3.12,
        },
    ],
};

export default LITTLEROOT_TOWN;
