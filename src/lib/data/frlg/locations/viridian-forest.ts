import { viridianForest } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_FOREST: Location = {
    name: 'Viridian Forest',
    encountersKey: 'viridian-forest',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Brock' }],
    map: viridianForest,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'antidote', x: 75.0, y: 31.16 },
        { count: 1, hidden: false, slug: 'potion', x: 39.81, y: 50.0 },
        { count: 1, hidden: false, slug: 'poke-ball', x: 10.19, y: 60.14 },
        { count: 1, hidden: false, slug: 'potion', x: 91.67, y: 87.68 },
        { count: 1, hidden: true, slug: 'potion', x: 6.48, y: 32.61 },
        { count: 1, hidden: true, slug: 'antidote', x: 52.78, y: 83.33 },
    ],
    battles: [
        { battleKey: 'bug-catcher-rick', x: 87.96, y: 65.58 },
        { battleKey: 'bug-catcher-doug', x: 87.96, y: 42.39 },
        { battleKey: 'bug-catcher-anthony', x: 80.56, y: 9.06 },
        { battleKey: 'bug-catcher-charlie', x: 30.56, y: 7.61 },
        { battleKey: 'bug-catcher-sammy', x: 13.89, y: 32.25 },
    ],
    transitions: [
        { height: 32, location: 'Route 2', width: 32, x: 10.19, y: 13.59 },
        { height: 32, location: 'Route 2', width: 32, x: 54.63, y: 90.58 },
    ],
};

export default VIRIDIAN_FOREST;
