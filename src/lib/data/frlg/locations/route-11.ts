import { route11 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_11: Location = {
    name: 'Route 11',
    encountersKey: 'route-11',
    map: route11,
    mapAnchor: MapAnchor.Left,
    battles: [
        { battleKey: 'youngster-eddie', x: 27.08, y: 41.25 },
        { battleKey: 'gamer-hugo', x: 22.92, y: 86.25 },
        { battleKey: 'engineer-bernie', x: 45.14, y: 91.25 },
        { battleKey: 'youngster-dave', x: 39.58, y: 51.25 },
        { battleKey: 'youngster-dillon', x: 43.75, y: 41.25 },
        { battleKey: 'gamer-jasper', x: 53.47, y: 76.25 },
        { battleKey: 'engineer-braxton', x: 59.03, y: 41.25 },
        { battleKey: 'gamer-darian', x: 70.14, y: 21.25 },
        { battleKey: 'youngster-yasu', x: 70.14, y: 71.25 },
        { battleKey: 'gamer-dirk', x: 79.86, y: 81.25 },
    ],
};

export default ROUTE_11;
