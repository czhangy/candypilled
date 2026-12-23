import { cinnabarGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CINNABAR_GYM: Location = {
    name: 'Cinnabar Gym',
    map: cinnabarGym,
    mapAnchor: MapAnchor.Center,
};

export default CINNABAR_GYM;
