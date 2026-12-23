import { viridianCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_CITY: Location = {
    name: 'Viridian City',
    encountersKey: 'viridian-city',
    map: viridianCity,
    mapAnchor: MapAnchor.Bottom,
};

export default VIRIDIAN_CITY;
