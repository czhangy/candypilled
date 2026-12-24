import { ceruleanGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_GYM: Location = {
    name: 'Cerulean Gym',
    map: ceruleanGym,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'swimmer-m-luis', x: 62.5, y: 63.64 },
        { battleKey: 'picnicker-diana', x: 25.0, y: 37.66 },
        { battleKey: 'leader-misty', x: 50.0, y: 32.47 },
    ],
};

export default CERULEAN_GYM;
