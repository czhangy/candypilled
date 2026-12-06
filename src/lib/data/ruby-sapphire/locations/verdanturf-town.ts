import { verdanturfTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERDANTURF_TOWN: Location = {
    name: 'Verdanturf Town',
    map: verdanturfTown,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Rusturf Tunnel', width: 32, x: 42.5, y: 5.63 },
        {
            direction: 'right',
            height: 320,
            location: 'Route 117',
            width: 20,
            x: 103.12,
            y: 50,
        },
    ],
};

export default VERDANTURF_TOWN;
