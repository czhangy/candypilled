import { bondBridge } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BOND_BRIDGE: Location = {
    name: 'Bond Bridge',
    encountersKey: 'three-island-bond-bridge',
    map: bondBridge,
    mapAnchor: MapAnchor.Right,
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
};

export default BOND_BRIDGE;
