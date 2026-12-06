import { littlerootTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LITTLEROOT_TOWN: Location = {
    name: 'Littleroot Town',
    map: littlerootTown,
    mapAnchor: MapAnchor.Center,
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
