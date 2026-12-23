import { route14 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_14: Location = {
    name: 'Route 14',
    encountersKey: 'route-14',
    map: route14,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_14;
