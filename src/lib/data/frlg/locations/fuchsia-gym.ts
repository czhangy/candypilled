import { fuchsiaGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FUCHSIA_GYM: Location = {
    name: 'Fuchsia Gym',
    map: fuchsiaGym,
    mapAnchor: MapAnchor.Center,
};

export default FUCHSIA_GYM;
