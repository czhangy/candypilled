import { route21 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_21: Location = {
    name: 'Route 21',
    encountersKey: 'route-21',
    map: route21,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_21;
