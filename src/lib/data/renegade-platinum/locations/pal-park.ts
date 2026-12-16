import { palPark } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PAL_PARK: Location = {
    name: 'Pal Park',
    map: palPark,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'castle-valet-darach', count: 1, slug: 'tea' }],
    battles: [
        {
            battleKey: 'castle-valet-darach',
            x: 17.32,
            y: 4.07,
        },
    ],
    transitions: [
        { height: 32, location: 'Route 221', width: 32, x: 44.0, y: 96.9 },
    ],
};

export default PAL_PARK;
