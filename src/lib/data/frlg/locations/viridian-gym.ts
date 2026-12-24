import { viridianGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_GYM: Location = {
    name: 'Viridian Gym',
    map: viridianGym,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'ace-trainer-m-yuji', x: 62.5, y: 44.09 },
        { battleKey: 'tamer-cole', x: 12.5, y: 91.4 },
        { battleKey: 'black-belt-kiyo', x: 17.5, y: 48.39 },
        { battleKey: 'ace-trainer-m-samuel', x: 32.5, y: 35.48 },
        { battleKey: 'black-belt-atsushi', x: 57.5, y: 61.29 },
        { battleKey: 'tamer-jason', x: 52.5, y: 44.09 },
        { battleKey: 'ace-trainer-m-warren', x: 67.5, y: 31.18 },
        { battleKey: 'black-belt-takashi', x: 52.5, y: 9.68 },
        { battleKey: 'leader-giovanni', x: 12.5, y: 9.68 },
    ],
};

export default VIRIDIAN_GYM;
