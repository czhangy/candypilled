import { mauvilleCity } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MAUVILLE_CITY: Location = {
    name: 'Mauville City',
    map: mauvilleCity,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'pkmn-trainer-wally',
            x: 21.25,
            y: 31.72,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 111',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -3.12,
        },
        { height: 32, location: 'Mauville Gym', width: 32, x: 21.25, y: 25.63 },
        {
            direction: 'left',
            height: 320,
            location: 'Route 117',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 118',
            subarea: 'West',
            width: 20,
            x: 101.56,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 110',
            width: 640,
            x: 50,
            y: 103.12,
        },
    ],
};

export default MAUVILLE_CITY;
