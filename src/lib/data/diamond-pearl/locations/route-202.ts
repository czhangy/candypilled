import { route202Dawn, route202Lucas } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_202: Location = {
    name: 'Route 202',
    map: { male: route202Dawn, female: route202Lucas },
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'potion', x: 7.81, y: 20.31 },
        { count: 5, npc: true, slug: 'poke-ball', x: 45.41, y: 84.57 },
    ],
    encountersKey: 'sinnoh-route-202',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Roark' }],
    battles: [
        {
            battleKey: 'youngster-tristan',
            x: 20.41,
            y: 40.82,
        },
        {
            battleKey: 'lass-natalie',
            x: 67.29,
            y: 56.45,
        },
        {
            battleKey: 'youngster-logan',
            x: 79.79,
            y: 12.7,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Jubilife City',
            width: 512,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Sandgem Town',
            width: 512,
            x: 50,
            y: 101.95,
        },
    ],
};

export default ROUTE_202;
