import { route19 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_19: Location = {
    name: 'Route 19',
    encountersKey: 'route-19',
    map: route19,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'swimmer-m-richard', x: 43.75, y: 15.42 },
        { battleKey: 'swimmer-m-reece', x: 64.58, y: 17.08 },
        { battleKey: 'swimmer-m-tony', x: 52.08, y: 28.75 },
        { battleKey: 'swimmer-m-david', x: 68.75, y: 37.08 },
        { battleKey: 'swimmer-m-douglas', x: 35.42, y: 45.42 },
        { battleKey: 'swimmer-m-matthew', x: 77.08, y: 55.42 },
        {
            battleKey: 'sis-and-bro-lia-and-luc',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 37.5,
            y: 68.75,
        },
        { battleKey: 'swimmer-m-axle', x: 47.92, y: 78.75 },
        { battleKey: 'swimmer-f-alice', x: 60.42, y: 80.42 },
        { battleKey: 'swimmer-f-anya', x: 39.58, y: 80.42 },
        { battleKey: 'swimmer-f-connie', x: 52.08, y: 82.08 },
    ],
};

export default ROUTE_19;
