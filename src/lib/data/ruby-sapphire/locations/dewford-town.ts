import { dewfordTown } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DEWFORD_TOWN: Location = {
    name: 'Dewford Town',
    map: dewfordTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, npc: true, slug: 'old-rod', x: 62.5, y: 71.72 },
        { count: 1, hidden: false, slug: 'sludge-bomb', x: 17.5, y: 17.5 },
        { count: 1, hidden: false, slug: 'silk-scarf', x: 42.5, y: 42.5 },
    ],
    encountersKey: 'dewford-town',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 106',
            width: 320,
            x: 50,
            y: -3.12,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 107',
            width: 20,
            x: 103.12,
            y: 50,
        },
        { height: 32, location: 'Dewford Gym', width: 32, x: 42.5, y: 86.09 },
        {
            height: 16,
            location: 'Route 104',
            subarea: 'South',
            width: 32,
            x: 62.5,
            y: 50,
        },
        {
            height: 16,
            location: 'Route 109',
            subarea: 'Beach',
            width: 32,
            x: 62.5,
            y: 45,
        },
    ],
};

export default DEWFORD_TOWN;
