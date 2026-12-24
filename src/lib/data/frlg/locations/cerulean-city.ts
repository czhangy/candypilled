import { ceruleanCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_CITY: Location = {
    name: 'Cerulean City',
    encountersKey: 'cerulean-city',
    map: ceruleanCity,
    mapAnchor: MapAnchor.Left,
    battles: [
        { battleKey: 'rival-blue-cerulean-city', x: 48.96, y: 13.13 },
        { battleKey: 'team-rocket-grunt-m-cerulean-city', x: 69.79, y: 15.62 },
    ],
};

export default CERULEAN_CITY;
