import { pewterGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PEWTER_GYM: Location = {
    name: 'Pewter Gym',
    map: pewterGym,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'camper-liam', x: 25.0, y: 54.1 },
        { battleKey: 'leader-brock', x: 50.0, y: 34.43 },
    ],
};

export default PEWTER_GYM;
