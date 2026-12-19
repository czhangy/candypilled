import { route102 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_102: Location = {
    name: 'Route 102',
    map: route102,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'potion', x: 23, y: 77.5 },
        { count: 2, hidden: false, slug: 'oran-berry', x: 49, y: 12.5 },
        { count: 2, hidden: false, slug: 'pecha-berry', x: 51, y: 12.5 },
    ],
    encountersKey: 'hoenn-route-102',
    methodSplits: [
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.Surf, split: 'Winona' },
        { method: EncounterMethod.Grass, split: 'Roxanne' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'youngster-calvin',
            x: 66.94,
            y: 71.67,
        },
        {
            battleKey: 'bug-catcher-rick',
            x: 51.06,
            y: 76.36,
        },
        {
            battleKey: 'youngster-allen',
            x: 38.94,
            y: 21.98,
        },
        {
            battleKey: 'lass-tiana',
            x: 16.94,
            y: 36.36,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Petalburg City',
            width: 20,
            x: -1.25,
            y: 50,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Oldale Town',
            width: 20,
            x: 101.25,
            y: 50,
        },
    ],
};

export default ROUTE_102;
