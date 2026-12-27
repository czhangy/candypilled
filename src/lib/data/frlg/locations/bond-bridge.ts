import { bondBridge } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BOND_BRIDGE: Location = {
    name: 'Bond Bridge',
    encountersKey: 'three-island-bond-bridge',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Giovanni' },
        { method: EncounterMethod.Surf, split: 'Giovanni' },
        { method: EncounterMethod.OldRod, split: 'Giovanni' },
        { method: EncounterMethod.GoodRod, split: 'Giovanni' },
        { method: EncounterMethod.SuperRod, split: 'Giovanni' },
    ],
    map: bondBridge,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: true, slug: 'max-repel', x: 64.06, y: 27.5 },
        { count: 1, hidden: true, slug: 'pearl', x: 46.35, y: 62.5 },
        { count: 1, hidden: true, slug: 'stardust', x: 34.9, y: 37.5 },
    ],
    battles: [
        {
            battleKey: 'twins-joy-and-meg',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 81.25,
            y: 26.25,
        },
        { battleKey: 'aroma-lady-violet', x: 71.35, y: 51.25 },
        { battleKey: 'tuber-alexis', x: 52.6, y: 56.25 },
        { battleKey: 'swimmer-f-tisha', x: 38.02, y: 21.25 },
        { battleKey: 'tuber-amira', x: 34.9, y: 66.25 },
        { battleKey: 'aroma-lady-nikki', x: 28.65, y: 51.25 },
    ],
    transitions: [
        { height: 32, location: 'Berry Forest', width: 32, x: 13.54, y: 28.75 },
        {
            direction: 'right',
            height: 320,
            location: 'Three Island',
            width: 20,
            x: 100.65,
            y: 50.0,
        },
    ],
};

export default BOND_BRIDGE;
