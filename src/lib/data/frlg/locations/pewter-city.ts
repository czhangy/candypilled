import { pewterCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PEWTER_CITY: Location = {
    name: 'Pewter City',
    map: pewterCity,
    mapAnchor: MapAnchor.Bottom,
};

export default PEWTER_CITY;
