import { grandLake } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GRAND_LAKE: Location = {
    name: 'Grand Lake',
    map: grandLake,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Valor Lakefront',
            width: 32,
            x: 50.4,
            y: 3.87,
        },
        { height: 32, location: 'Route 213', width: 32, x: 50.52, y: 94.19 },
    ],
};

export default GRAND_LAKE;
