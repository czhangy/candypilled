import { route11 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_11: Location = {
    name: 'Route 11',
    encountersKey: 'route-11',
    map: route11,
    mapAnchor: MapAnchor.Left,
};

export default ROUTE_11;
