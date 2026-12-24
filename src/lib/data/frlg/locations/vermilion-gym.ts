import { vermilionGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERMILION_GYM: Location = {
    name: 'Vermilion Gym',
    map: vermilionGym,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'sailor-dwayne', x: 77.27, y: 65.43 },
        { battleKey: 'engineer-baily', x: 22.73, y: 55.56 },
        { battleKey: 'gentleman-tucker', x: 68.18, y: 40.74 },
        { battleKey: 'leader-lt-surge', x: 50.0, y: 11.11 },
    ],
};

export default VERMILION_GYM;
