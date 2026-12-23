import { route19 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_19: Location = {
    name: 'Route 19',
    encountersKey: 'route-19',
    map: route19,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_19;
