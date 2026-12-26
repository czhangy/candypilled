import { route1 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_1: Location = {
    name: 'Route 1',
    encountersKey: 'route-1',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Brock' }],
    map: route1,
    mapAnchor: MapAnchor.Bottom,
    items: [{ count: 1, npc: true, slug: 'potion', x: 27.08, y: 70.63 }],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Pallet Town',
            subarea: 'Town',
            width: 384,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Viridian City',
            width: 384,
            x: 50.0,
            y: -1.56,
        },
    ],
};

export default ROUTE_1;
