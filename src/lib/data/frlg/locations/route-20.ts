import { route20 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_20: Location = {
    name: 'Route 20',
    encountersKey: 'route-20',
    map: route20,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_20;
