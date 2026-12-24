import { route10North, route10South } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_10: Location = {
    name: 'Route 10',
    subareas: [
        {
            name: 'North',
            encountersKey: 'route-10',
            map: route10North,
            mapAnchor: MapAnchor.Top,
            battles: [
                { battleKey: 'picnicker-heidi', x: 39.58, y: 50.46 },
                { battleKey: 'poke-maniac-mark', x: 56.25, y: 81.94 },
            ],
        },
        {
            name: 'South',
            map: route10South,
            mapAnchor: MapAnchor.Top,
            battles: [
                { battleKey: 'picnicker-carol', x: 31.25, y: 24.04 },
                { battleKey: 'hiker-clark', x: 18.75, y: 31.73 },
                { battleKey: 'hiker-trent', x: 18.75, y: 54.81 },
                { battleKey: 'poke-maniac-herman', x: 64.58, y: 62.5 },
            ],
        },
    ],
};

export default ROUTE_10;
