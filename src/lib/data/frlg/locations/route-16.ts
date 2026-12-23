import { route16 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_16: Location = {
    name: 'Route 16',
    encountersKey: 'route-16',
    map: route16,
    mapAnchor: MapAnchor.Right,
};

export default ROUTE_16;
