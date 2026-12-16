import { grandLake } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GRAND_LAKE: Location = {
    name: 'Grand Lake',
    map: grandLake,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, npc: true, slug: 'electirizer', x: 16.88, y: 55.6 },
        { count: 1, npc: true, slug: 'magmarizer', x: 30.21, y: 55.6 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Route 213',
            width: 32,
            x: 50.4,
            y: 3.87,
        },
        { height: 32, location: 'Route 213', width: 32, x: 50.52, y: 94.19 },
    ],
};

export default GRAND_LAKE;
