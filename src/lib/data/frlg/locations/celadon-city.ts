import { celadonCity, celadonCityGameCorner } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_CITY: Location = {
    name: 'Celadon City',
    subareas: [
        {
            name: 'City',
            encountersKey: 'celadon-city',
            map: celadonCity,
            mapAnchor: MapAnchor.TopRight,
        },
        {
            name: 'Game Corner',
            encountersKey: 'celadon-city-game-corner',
            map: celadonCityGameCorner,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-game-corner',
                    x: 63.89,
                    y: 15.79,
                },
            ],
        },
    ],
};

export default CELADON_CITY;
