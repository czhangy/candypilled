import { twinleafTown } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TWINLEAF_TOWN: Location = {
    name: 'Twinleaf Town',
    map: twinleafTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: true, slug: 'odd-keystone', x: 35.94, y: 92.19 },
        { count: 1, hidden: false, slug: 'journal', x: 61.72, y: 67.19 },
        { count: 1, hidden: false, slug: 'parcel', x: 66.41, y: 67.19 },
    ],
    encountersKey: 'twinleaf-town',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 201',
            width: 512,
            x: 50.0,
            y: -1.95,
        },
    ],
};

export default TWINLEAF_TOWN;
