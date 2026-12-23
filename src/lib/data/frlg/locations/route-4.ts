import { route4East, route4West } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_4: Location = {
    name: 'Route 4',
    subareas: [
        {
            name: 'West',
            encountersKey: 'route-4-west',
            map: route4West,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'East',
            encountersKey: 'route-4-east',
            map: route4East,
            mapAnchor: MapAnchor.Left,
        },
    ],
};

export default ROUTE_4;
