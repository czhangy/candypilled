import { route201 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_201: Location = {
    name: 'Route 201',
    map: route201,
    mapAnchor: MapAnchor.BottomLeft,
    items: [{ count: 10, npc: true, slug: 'potion', x: 69.58, y: 31.45 }],
    encountersKey: 'sinnoh-route-201',
    methodSplits: [{ method: EncounterMethod.Starter, split: 'Roark' }],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-1',
            x: 25.83,
            y: 72.07,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Verity Lakefront',
            width: 20,
            x: -0.98,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Sandgem Town',
            subarea: 'Town',
            width: 20,
            x: 100.98,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Twinleaf Town',
            subarea: 'Town',
            width: 1024,
            x: 50.0,
            y: 101.95,
        },
    ],
};

export default ROUTE_201;
