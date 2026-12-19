import { snowpointGym } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SNOWPOINT_GYM: Location = {
    name: 'Snowpoint Gym',
    map: snowpointGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-candice', count: 99, slug: 'avalanche' }],
    battles: [
        {
            battleKey: 'ace-trainer-snow-f-brenna',
            x: 21.35,
            y: 57.8,
        },
        {
            battleKey: 'ace-trainer-snow-m-isaiah',
            x: 83.26,
            y: 54.2,
        },
        {
            battleKey: 'ace-trainer-snow-m-sergio',
            x: 7.07,
            y: 44.7,
        },
        {
            battleKey: 'ace-trainer-snow-f-savannah',
            x: 97.54,
            y: 31.4,
        },
        {
            battleKey: 'ace-trainer-snow-f-alicia',
            x: 11.83,
            y: 21.6,
        },
        {
            battleKey: 'ace-trainer-snow-m-anton',
            x: 78.5,
            y: 11.3,
        },
        {
            battleKey: 'leader-candice',
            x: 49.93,
            y: 8.7,
        },
    ],
    transitions: [
        { height: 32, location: 'Snowpoint City', width: 32, x: 49.7, y: 98.1 },
    ],
};

export default SNOWPOINT_GYM;
