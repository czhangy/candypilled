import { route14 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_14: Location = {
    name: 'Route 14',
    encountersKey: 'route-14',
    map: route14,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'bird-keeper-carter', x: 31.25, y: 10.42 },
        { battleKey: 'bird-keeper-mitch', x: 35.42, y: 15.42 },
        { battleKey: 'bird-keeper-marlon', x: 68.75, y: 27.08 },
        { battleKey: 'bird-keeper-beck', x: 43.75, y: 23.75 },
        { battleKey: 'bird-keeper-donald', x: 77.08, y: 58.75 },
        { battleKey: 'bird-keeper-benny', x: 77.08, y: 78.75 },
        {
            battleKey: 'twins-kiri-and-jan',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 54.17,
            y: 85.42,
        },
        { battleKey: 'biker-gerald', x: 31.25, y: 62.08 },
        { battleKey: 'biker-malik', x: 31.25, y: 57.08 },
        { battleKey: 'biker-isaac', x: 31.25, y: 52.08 },
        { battleKey: 'biker-lukas', x: 43.75, y: 62.08 },
    ],
};

export default ROUTE_14;
