import { restaurant } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RESTAURANT: Location = {
    name: 'Restaurant',
    map: restaurant,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Valor Lakefront', width: 32, x: 50, y: 95.45 },
    ],
};

export default RESTAURANT;
