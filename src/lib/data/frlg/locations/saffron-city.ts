import { saffronCity, saffronCityDojo } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFFRON_CITY: Location = {
    name: 'Saffron City',
    subareas: [
        {
            name: 'City',
            map: saffronCity,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Dojo',
            encountersKey: 'saffron-city-dojo',
            map: saffronCityDojo,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default SAFFRON_CITY;
