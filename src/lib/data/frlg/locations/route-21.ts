import { route21 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_21: Location = {
    name: 'Route 21',
    encountersKey: 'route-21',
    map: route21,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'fisherman-wade', x: 68.75, y: 26.25 },
        { battleKey: 'fisherman-ronald', x: 31.25, y: 27.25 },
        {
            battleKey: 'sis-and-bro-lil-and-ian',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 62.5,
            y: 35.25,
        },
        { battleKey: 'swimmer-m-spencer', x: 52.08, y: 44.25 },
        { battleKey: 'fisherman-claude', x: 47.92, y: 58.25 },
        { battleKey: 'fisherman-nolan', x: 60.42, y: 65.25 },
        { battleKey: 'swimmer-m-jack', x: 64.58, y: 74.25 },
        { battleKey: 'swimmer-m-roland', x: 43.75, y: 79.25 },
        { battleKey: 'swimmer-m-jerome', x: 64.58, y: 88.25 },
    ],
};

export default ROUTE_21;
