import { route9 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_9: Location = {
    name: 'Route 9',
    encountersKey: 'route-9',
    map: route9,
    mapAnchor: MapAnchor.Left,
};

export default ROUTE_9;
