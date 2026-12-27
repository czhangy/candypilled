import { ceruleanGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_GYM: Location = {
    name: 'Cerulean Gym',
    map: ceruleanGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-misty', count: 1, slug: 'water-pulse' }],
    battles: [
        { battleKey: 'swimmer-m-luis', x: 62.5, y: 63.64 },
        { battleKey: 'picnicker-diana', x: 25.0, y: 37.66 },
        { battleKey: 'leader-misty', x: 50.0, y: 32.47 },
    ],
    transitions: [
        { height: 32, location: 'Cerulean City', width: 32, x: 50.0, y: 97.4 },
    ],
};

export default CERULEAN_GYM;
