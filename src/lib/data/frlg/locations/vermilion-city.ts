import { vermilionCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERMILION_CITY: Location = {
    name: 'Vermilion City',
    encountersKey: 'vermilion-city',
    map: vermilionCity,
    mapAnchor: MapAnchor.Top,
};

export default VERMILION_CITY;
