import { route219 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_219: Location = {
    name: 'Route 219',
    map: route219,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'antidote', x: 29.69, y: 42.19 },
        { count: 1, hidden: true, slug: 'super-potion', x: 48.44, y: 79.69 },
    ],
    encountersKey: 'sinnoh-route-219',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
    ],
    battles: [
        {
            battleKey: 'tuber-m-trenton',
            x: 36.04,
            y: 72.52,
        },
        {
            battleKey: 'tuber-f-mariel',
            x: 51.66,
            y: 72.52,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Sandgem Town',
            width: 512,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 220',
            width: 512,
            x: 50,
            y: 101.95,
        },
    ],
};

export default ROUTE_219;
