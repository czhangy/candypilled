import { route2 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_2: Location = {
    name: 'Route 2',
    encountersKey: 'route-2',
    map: route2,
    mapAnchor: MapAnchor.Bottom,
};

export default ROUTE_2;
