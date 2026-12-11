import { ravagedPath } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RAVAGED_PATH: Location = {
    name: 'Ravaged Path',
    map: ravagedPath,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'rock-tomb', x: 23.44, y: 70.14 },
        { count: 1, hidden: false, slug: 'luck-incense', x: 54.69, y: 18.35 },
        { count: 1, hidden: false, slug: 'water-pulse', x: 89.06, y: 6.83 },
        { count: 1, hidden: false, slug: 'antidote', x: 70.31, y: 81.65 },
    ],
    encountersKey: 'ravaged-path',
    methodSplits: [
        { method: EncounterMethod.Cave, split: 'Roark' },
        { method: EncounterMethod.OldRod, split: 'Gardenia' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.Surf, split: 'Byron' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Route 204',
            subarea: 'South',
            width: 32,
            x: 60.94,
            y: 94.36,
        },
        {
            height: 32,
            location: 'Route 204',
            subarea: 'North',
            width: 32,
            x: 89.26,
            y: 82.97,
        },
    ],
};

export default RAVAGED_PATH;
