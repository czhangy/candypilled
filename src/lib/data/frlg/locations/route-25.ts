import { route25 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_25: Location = {
    name: 'Route 25',
    encountersKey: 'route-25',
    map: route25,
    mapAnchor: MapAnchor.Left,
    battles: [
        { battleKey: 'hiker-franklin', x: 15.97, y: 21.25 },
        { battleKey: 'hiker-wayne', x: 24.31, y: 36.25 },
        { battleKey: 'youngster-joey', x: 25.69, y: 11.25 },
        { battleKey: 'youngster-dan', x: 31.25, y: 21.25 },
        { battleKey: 'picnicker-kelsey', x: 31.25, y: 41.25 },
        { battleKey: 'hiker-nob', x: 38.19, y: 46.25 },
        { battleKey: 'camper-flint', x: 39.58, y: 21.25 },
        { battleKey: 'youngster-chad', x: 50.69, y: 21.25 },
        { battleKey: 'lass-haley', x: 59.03, y: 26.25 },
    ],
};

export default ROUTE_25;
