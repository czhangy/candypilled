import { route10North, route10South } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_10: Location = {
    name: 'Route 10',
    subareas: [
        {
            name: 'North',
            encountersKey: 'route-10',
            map: route10North,
            mapAnchor: MapAnchor.Top,
        },
        {
            name: 'South',
            map: route10South,
            mapAnchor: MapAnchor.Top,
        },
    ],
};

export default ROUTE_10;
