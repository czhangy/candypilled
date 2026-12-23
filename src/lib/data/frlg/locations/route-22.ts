import { route22 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_22: Location = {
    name: 'Route 22',
    encountersKey: 'route-22',
    map: route22,
    mapAnchor: MapAnchor.Center,
};

export default ROUTE_22;
