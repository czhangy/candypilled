import { route7 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_7: Location = {
    name: 'Route 7',
    encountersKey: 'route-7',
    map: route7,
    mapAnchor: MapAnchor.Center,
};

export default ROUTE_7;
