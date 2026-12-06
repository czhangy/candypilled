import { grandLake } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GRAND_LAKE: Location = {
    name: 'Grand Lake',
    map: grandLake,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Route 213', width: 32, x: 50, y: 94.19 },
        { height: 32, location: 'Valor Lakefront', width: 32, x: 50, y: 3.87 },
    ],
};

export default GRAND_LAKE;
