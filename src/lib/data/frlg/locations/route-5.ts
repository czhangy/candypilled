import { route5 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_5: Location = {
    name: 'Route 5',
    encountersKey: 'route-5',
    map: route5,
    mapAnchor: MapAnchor.Top,
};

export default ROUTE_5;
