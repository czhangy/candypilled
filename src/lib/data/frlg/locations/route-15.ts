import { route15 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_15: Location = {
    name: 'Route 15',
    encountersKey: 'route-15',
    map: route15,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_15;
