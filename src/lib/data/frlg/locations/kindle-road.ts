import { kindleRoad } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const KINDLE_ROAD: Location = {
    name: 'Kindle Road',
    encountersKey: 'one-island-kindle-road',
    map: kindleRoad,
    mapAnchor: MapAnchor.Bottom,
    battles: [
        { battleKey: 'swimmer-f-abigail', x: 72.92, y: 94.46 },
        { battleKey: 'picnicker-claire', x: 39.58, y: 77.32 },
        { battleKey: 'crush-girl-tanya', x: 77.08, y: 75.18 },
        { battleKey: 'camper-bryce', x: 47.92, y: 63.75 },
        { battleKey: 'swimmer-m-garrett', x: 81.25, y: 56.61 },
        {
            battleKey: 'crush-kin-mik-and-kia',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 37.5,
            y: 48.75,
        },
        { battleKey: 'black-belt-hugh', x: 47.92, y: 45.89 },
        { battleKey: 'black-belt-shea', x: 68.75, y: 45.89 },
        { battleKey: 'crush-girl-sharon', x: 39.58, y: 38.04 },
        { battleKey: 'swimmer-m-finn', x: 31.25, y: 28.04 },
        { battleKey: 'swimmer-f-maria', x: 47.92, y: 23.04 },
        { battleKey: 'fisherman-tommy', x: 64.58, y: 18.04 },
    ],
};

export default KINDLE_ROAD;
