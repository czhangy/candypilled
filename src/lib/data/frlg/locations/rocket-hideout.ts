import {
    rocketHideoutB1f,
    rocketHideoutB2f,
    rocketHideoutB3f,
    rocketHideoutB4f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROCKET_HIDEOUT: Location = {
    name: 'Rocket Hideout',
    subareas: [
        {
            name: 'B1F',
            map: rocketHideoutB1f,
            mapAnchor: MapAnchor.Top,
        },
        {
            name: 'B2F',
            map: rocketHideoutB2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B3F',
            map: rocketHideoutB3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B4F',
            map: rocketHideoutB4f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default ROCKET_HIDEOUT;
