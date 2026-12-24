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
            battles: [
                { battleKey: 'black-belt-hitoshi', x: 95.45, y: 65.35 },
                { battleKey: 'black-belt-hideki', x: 4.55, y: 65.35 },
                { battleKey: 'black-belt-aaron', x: 95.45, y: 51.32 },
                { battleKey: 'black-belt-mike', x: 4.55, y: 51.32 },
                { battleKey: 'black-belt-koichi', x: 50.0, y: 30.26 },
            ],
        },
    ],
};

export default SAFFRON_CITY;
