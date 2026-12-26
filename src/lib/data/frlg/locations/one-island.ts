import { oneIsland } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ONE_ISLAND: Location = {
    name: 'One Island',
    encountersKey: 'one-island',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Giovanni' },
        { method: EncounterMethod.OldRod, split: 'Giovanni' },
        { method: EncounterMethod.GoodRod, split: 'Giovanni' },
        { method: EncounterMethod.SuperRod, split: 'Giovanni' },
    ],
    map: oneIsland,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'meteorite', x: 57.29, y: 27.5 },
        { count: 1, hidden: false, slug: 'tri-pass', x: 63.54, y: 27.5 },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Kindle Road',
            width: 20,
            x: 102.6,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Treasure Beach',
            width: 384,
            x: 50.0,
            y: 103.13,
        },
    ],
};

export default ONE_ISLAND;
