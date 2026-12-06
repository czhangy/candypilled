import {
    poketchCo1f,
    poketchCo2f,
    poketchCo3f,
} from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKETCH_CO: Location = {
    name: 'Pokétch Co.',
    subareas: [
        {
            name: '1F',
            map: poketchCo1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife City',
                    subarea: 'City',
                    width: 32,
                    x: 13.16,
                    y: 94.83,
                },
                {
                    height: 32,
                    location: 'Jubilife City',
                    subarea: 'City',
                    width: 32,
                    x: 81.58,
                    y: 94.83,
                },
                {
                    height: 32,
                    location: 'Pokétch Co.',
                    subarea: '2F',
                    width: 32,
                    x: 37.83,
                    y: 12.07,
                },
            ],
        },
        {
            name: '2F',
            map: poketchCo2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Pokétch Co.',
                    subarea: '3F',
                    width: 32,
                    x: 36.84,
                    y: 12.05,
                },
                {
                    height: 32,
                    location: 'Pokétch Co.',
                    subarea: '1F',
                    width: 32,
                    x: 69.74,
                    y: 12.05,
                },
            ],
        },
        {
            name: '3F',
            map: poketchCo3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Pokétch Co.',
                    subarea: '2F',
                    width: 32,
                    x: 69.74,
                    y: 12.05,
                },
            ],
        },
    ],
};

export default POKETCH_CO;
