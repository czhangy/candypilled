import { route18 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_18: Location = {
    name: 'Route 18',
    encountersKey: 'route-18',
    map: route18,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_18;
