import { route1 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_1: Location = {
    name: 'Route 1',
    encountersKey: 'route-1',
    map: route1,
    mapAnchor: MapAnchor.Bottom,
};

export default ROUTE_1;
