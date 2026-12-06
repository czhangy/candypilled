import { oldaleTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OLDALE_TOWN: Location = {
    name: 'Oldale Town',
    map: oldaleTown,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 103',
            subarea: 'West',
            width: 320,
            x: 50,
            y: -3.12,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 102',
            width: 20,
            x: -3.12,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 101',
            width: 320,
            x: 50,
            y: 103.12,
        },
    ],
};

export default OLDALE_TOWN;
