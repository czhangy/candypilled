import { route13 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_13: Location = {
    name: 'Route 13',
    encountersKey: 'route-13',
    map: route13,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_13;
