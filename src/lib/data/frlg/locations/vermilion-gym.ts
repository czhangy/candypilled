import { vermilionGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERMILION_GYM: Location = {
    name: 'Vermilion Gym',
    map: vermilionGym,
    mapAnchor: MapAnchor.Center,
};

export default VERMILION_GYM;
