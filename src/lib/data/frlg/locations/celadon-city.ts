import { celadonCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_CITY: Location = {
    name: 'Celadon City',
    encountersKey: 'celadon-city',
    map: celadonCity,
    mapAnchor: MapAnchor.TopRight,
};

export default CELADON_CITY;
