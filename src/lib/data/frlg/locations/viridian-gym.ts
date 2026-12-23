import { viridianGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_GYM: Location = {
    name: 'Viridian Gym',
    map: viridianGym,
    mapAnchor: MapAnchor.Center,
};

export default VIRIDIAN_GYM;
