import { saffronGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFFRON_GYM: Location = {
    name: 'Saffron Gym',
    map: saffronGym,
    mapAnchor: MapAnchor.Center,
};

export default SAFFRON_GYM;
