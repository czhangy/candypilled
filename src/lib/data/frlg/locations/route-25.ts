import { route25 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_25: Location = {
    name: 'Route 25',
    encountersKey: 'route-25',
    map: route25,
    mapAnchor: MapAnchor.Left,
};

export default ROUTE_25;
