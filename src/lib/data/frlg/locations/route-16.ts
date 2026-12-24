import { route16 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_16: Location = {
    name: 'Route 16',
    encountersKey: 'route-16',
    map: route16,
    mapAnchor: MapAnchor.Right,
    battles: [
        {
            battleKey: 'young-couple-lea-and-jed',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 64.58,
            y: 26.25,
        },
        { battleKey: 'biker-lao', x: 34.38, y: 61.25 },
        { battleKey: 'cue-ball-koji', x: 30.21, y: 71.25 },
        { battleKey: 'cue-ball-luke', x: 26.04, y: 61.25 },
        { battleKey: 'biker-hideo', x: 21.88, y: 71.25 },
        { battleKey: 'biker-ruben', x: 17.71, y: 61.25 },
        { battleKey: 'cue-ball-camron', x: 13.54, y: 71.25 },
    ],
};

export default ROUTE_16;
