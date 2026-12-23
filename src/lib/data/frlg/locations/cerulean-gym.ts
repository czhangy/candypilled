import { ceruleanGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_GYM: Location = {
    name: 'Cerulean Gym',
    map: ceruleanGym,
    mapAnchor: MapAnchor.Center,
};

export default CERULEAN_GYM;
