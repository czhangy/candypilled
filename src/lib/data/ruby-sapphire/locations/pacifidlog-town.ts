import { pacifidlogTown } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PACIFIDLOG_TOWN: Location = {
    name: 'Pacifidlog Town',
    map: pacifidlogTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'return', x: 13.75, y: 56.25 },
        { count: 1, hidden: false, slug: 'frustration', x: 21.25, y: 56.25 },
    ],
    encountersKey: 'pacifidlog-town',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
        { method: EncounterMethod.Trade, split: 'Winona' },
    ],
    transitions: [
        {
            direction: 'left',
            height: 640,
            location: 'Route 132',
            width: 20,
            x: -3.12,
            y: 50,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 131',
            width: 20,
            x: 103.12,
            y: 50,
        },
    ],
};

export default PACIFIDLOG_TOWN;
