import { route23 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_23: Location = {
    name: 'Route 23',
    encountersKey: 'route-23',
    map: route23,
    mapAnchor: MapAnchor.Bottom,
};

export default ROUTE_23;
