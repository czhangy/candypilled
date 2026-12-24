import { route15 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_15: Location = {
    name: 'Route 15',
    encountersKey: 'route-15',
    map: route15,
    mapAnchor: MapAnchor.Right,
    battles: [
        { battleKey: 'picnicker-becky', x: 72.92, y: 41.25 },
        {
            battleKey: 'crush-kin-ron-and-mya',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 55.56,
            y: 36.25,
        },
        { battleKey: 'picnicker-celia', x: 39.58, y: 31.25 },
        { battleKey: 'biker-ernest', x: 88.19, y: 66.25 },
        { battleKey: 'biker-alex', x: 82.64, y: 61.25 },
        { battleKey: 'beauty-grace', x: 75.69, y: 61.25 },
        { battleKey: 'beauty-olivia', x: 70.14, y: 61.25 },
        { battleKey: 'picnicker-kindra', x: 61.81, y: 66.25 },
        { battleKey: 'bird-keeper-chester', x: 52.08, y: 71.25 },
        { battleKey: 'bird-keeper-edwin', x: 43.75, y: 61.25 },
        { battleKey: 'picnicker-yazmin', x: 31.25, y: 66.25 },
    ],
};

export default ROUTE_15;
