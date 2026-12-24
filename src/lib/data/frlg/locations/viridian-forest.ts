import { viridianForest } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_FOREST: Location = {
    name: 'Viridian Forest',
    encountersKey: 'viridian-forest',
    map: viridianForest,
    mapAnchor: MapAnchor.Bottom,
    battles: [
        { battleKey: 'bug-catcher-rick', x: 87.96, y: 65.58 },
        { battleKey: 'bug-catcher-doug', x: 87.96, y: 42.39 },
        { battleKey: 'bug-catcher-anthony', x: 80.56, y: 9.06 },
        { battleKey: 'bug-catcher-charlie', x: 30.56, y: 7.61 },
        { battleKey: 'bug-catcher-sammy', x: 13.89, y: 32.25 },
    ],
};

export default VIRIDIAN_FOREST;
