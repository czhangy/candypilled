import { treasureBeach } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TREASURE_BEACH: Location = {
    name: 'Treasure Beach',
    encountersKey: 'one-island-treasure-beach',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Giovanni' },
        { method: EncounterMethod.Surf, split: 'Giovanni' },
        { method: EncounterMethod.OldRod, split: 'Giovanni' },
        { method: EncounterMethod.GoodRod, split: 'Giovanni' },
        { method: EncounterMethod.SuperRod, split: 'Giovanni' },
    ],
    map: treasureBeach,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: true, slug: 'stardust', x: 35.42, y: 51.25 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 64.58, y: 56.25 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 35.42, y: 68.75 },
        { count: 1, hidden: true, slug: 'stardust', x: 56.25, y: 68.75 },
        { count: 1, hidden: true, slug: 'star-piece', x: 64.58, y: 73.75 },
        { count: 1, hidden: true, slug: 'pearl', x: 47.92, y: 78.75 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 68.75, y: 83.75 },
        { count: 1, hidden: true, slug: 'pearl', x: 39.58, y: 86.25 },
    ],
    battles: [{ battleKey: 'swimmer-f-amara', x: 35.42, y: 28.12 }],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'One Island',
            width: 384,
            x: 50.0,
            y: -1.56,
        },
    ],
};

export default TREASURE_BEACH;
