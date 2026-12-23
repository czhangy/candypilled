import { fuchsiaCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FUCHSIA_CITY: Location = {
    name: 'Fuchsia City',
    encountersKey: 'fuchsia-city',
    map: fuchsiaCity,
    mapAnchor: MapAnchor.Right,
};

export default FUCHSIA_CITY;
