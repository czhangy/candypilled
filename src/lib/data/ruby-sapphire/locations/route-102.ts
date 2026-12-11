import { route102 } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_102: Location = {
    name: 'Route 102',
    map: route102,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'hoenn-route-102',
    items: [
        { count: 1, hidden: false, slug: 'potion', x: 23, y: 77.5 },
        { count: 2, hidden: false, slug: 'oran-berry', x: 49, y: 12.5 },
        { count: 2, hidden: false, slug: 'pecha-berry', x: 51, y: 12.5 },
    ],
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Roxanne' },
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'youngster-calvin',
            x: 67,
            y: 71.72,
        },
        {
            battleKey: 'bug-catcher-rick',
            x: 51,
            y: 76.72,
        },
        {
            battleKey: 'youngster-allen',
            x: 39,
            y: 21.72,
        },
        {
            battleKey: 'lass-tiana',
            x: 17,
            y: 36.72,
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
