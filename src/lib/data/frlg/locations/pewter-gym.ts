import { pewterGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PEWTER_GYM: Location = {
    name: 'Pewter Gym',
    map: pewterGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-brock', count: 1, slug: 'rock-tomb' }],
    battles: [
        { battleKey: 'camper-liam', x: 25.0, y: 54.1 },
        { battleKey: 'leader-brock', x: 50.0, y: 34.43 },
    ],
    transitions: [
        { height: 32, location: 'Pewter City', width: 32, x: 50.0, y: 96.72 },
    ],
};

export default PEWTER_GYM;
