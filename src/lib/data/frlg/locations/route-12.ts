import { route12 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_12: Location = {
    name: 'Route 12',
    encountersKey: 'route-12',
    map: route12,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_12;
