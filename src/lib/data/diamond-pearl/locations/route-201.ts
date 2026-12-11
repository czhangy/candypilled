import { route201 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_201: Location = {
    name: 'Route 201',
    map: route201,
    mapAnchor: MapAnchor.BottomLeft,
    items: [{ count: 1, npc: true, slug: 'potion', x: 69.58, y: 31.45 }],
    encountersKey: 'sinnoh-route-201',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Roark' }],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Verity Lakefront',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Sandgem Town',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Twinleaf Town',
            width: 1024,
            x: 50,
            y: 101.95,
        },
    ],
};

export default ROUTE_201;
