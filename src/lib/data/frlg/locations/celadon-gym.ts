import { celadonGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_GYM: Location = {
    name: 'Celadon Gym',
    map: celadonGym,
    mapAnchor: MapAnchor.Center,
};

export default CELADON_GYM;
