import { ravagedPath } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RAVAGED_PATH: Location = {
    name: 'Ravaged Path',
    map: ravagedPath,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 99, hidden: false, slug: 'rock-tomb', x: 20.31, y: 66.31 },
        { count: 1, hidden: false, slug: 'luck-incense', x: 54.69, y: 18.35 },
        { count: 99, hidden: false, slug: 'stone-edge', x: 89.06, y: 6.83 },
        { count: 1, hidden: false, slug: 'expert-belt', x: 35.94, y: 66.31 },
    ],
    encountersKey: 'ravaged-path',
    methodSplits: [
        { method: EncounterMethod.Cave, split: 'Roark' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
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
