import { route18 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_18: Location = {
    name: 'Route 18',
    encountersKey: 'route-18',
    map: route18,
    mapAnchor: MapAnchor.Right,
    battles: [
        { battleKey: 'bird-keeper-jacob', x: 77.5, y: 71.25 },
        { battleKey: 'bird-keeper-wilton', x: 65.83, y: 61.25 },
        { battleKey: 'bird-keeper-ramiro', x: 69.17, y: 76.25 },
    ],
};

export default ROUTE_18;
