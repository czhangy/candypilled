import { route6 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_6: Location = {
    name: 'Route 6',
    encountersKey: 'route-6',
    map: route6,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_6;
