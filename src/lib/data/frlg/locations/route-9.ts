import { route9 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_9: Location = {
    name: 'Route 9',
    encountersKey: 'route-9',
    map: route9,
    mapAnchor: MapAnchor.Left,
    battles: [
        { battleKey: 'picnicker-alicia', x: 20.14, y: 51.25 },
        { battleKey: 'hiker-jeremy', x: 28.47, y: 86.25 },
        { battleKey: 'camper-chris', x: 36.81, y: 36.25 },
        { battleKey: 'bug-catcher-brent', x: 36.81, y: 6.25 },
        { battleKey: 'hiker-alan', x: 85.42, y: 81.25 },
        { battleKey: 'bug-catcher-conner', x: 68.75, y: 36.25 },
        { battleKey: 'camper-drew', x: 50.69, y: 31.25 },
        { battleKey: 'hiker-brice', x: 74.31, y: 11.25 },
        { battleKey: 'picnicker-caitlin', x: 84.03, y: 46.25 },
    ],
};

export default ROUTE_9;
