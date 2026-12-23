import { route8 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_8: Location = {
    name: 'Route 8',
    encountersKey: 'route-8',
    map: route8,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_8;
