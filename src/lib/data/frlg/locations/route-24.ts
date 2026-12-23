import { route24 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_24: Location = {
    name: 'Route 24',
    encountersKey: 'route-24',
    map: route24,
    mapAnchor: MapAnchor.Bottom,
};

export default ROUTE_24;
