import { route3 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_3: Location = {
    name: 'Route 3',
    encountersKey: 'route-3',
    map: route3,
    mapAnchor: MapAnchor.Left,
};

export default ROUTE_3;
