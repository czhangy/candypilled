import { pewterGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PEWTER_GYM: Location = {
    name: 'Pewter Gym',
    map: pewterGym,
    mapAnchor: MapAnchor.Center,
};

export default PEWTER_GYM;
