import { route22 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_22: Location = {
    name: 'Route 22',
    encountersKey: 'route-22',
    map: route22,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'rival-blue-route-22-early', x: 67.71, y: 17.71 },
        { battleKey: 'rival-blue-route-22-late', x: 67.71, y: 26.04 },
    ],
};

export default ROUTE_22;
