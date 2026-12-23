import { ceruleanCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_CITY: Location = {
    name: 'Cerulean City',
    encountersKey: 'cerulean-city',
    map: ceruleanCity,
    mapAnchor: MapAnchor.Left,
};

export default CERULEAN_CITY;
