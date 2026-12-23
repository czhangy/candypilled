import { route17 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_17: Location = {
    name: 'Route 17',
    encountersKey: 'route-17',
    map: route17,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_17;
