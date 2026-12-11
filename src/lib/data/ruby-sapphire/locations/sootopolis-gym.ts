import {
    sootopolisGym1f,
    sootopolisGymB1f,
} from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOOTOPOLIS_GYM: Location = {
    name: 'Sootopolis Gym',
    subareas: [
        {
            name: '1F',
            map: sootopolisGym1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { battleKey: 'leader-wallace', count: 1, slug: 'water-pulse' },
            ],
            battles: [{ battleKey: 'leader-wallace', x: 50, y: 9.01 }],
            transitions: [
                {
                    height: 32,
                    location: 'Sootopolis Gym',
                    subarea: 'B1F',
                    width: 32,
                    x: 67.65,
                    y: 86.54,
                },
                {
                    height: 32,
                    location: 'Sootopolis City',
                    width: 32,
                    x: 52.94,
                    y: 98.08,
                },
            ],
        },
        {
            name: 'B1F',
            map: sootopolisGymB1f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'lass-crissy', x: 50, y: 28.25 },
                { battleKey: 'beauty-olivia', x: 73.53, y: 28.25 },
                { battleKey: 'beauty-tiffany', x: 20.59, y: 35.94 },
                { battleKey: 'pokefan-f-marissa', x: 67.65, y: 35.94 },
                { battleKey: 'beauty-bridget', x: 38.24, y: 51.32 },
                { battleKey: 'lady-brianna', x: 55.88, y: 55.17 },
                { battleKey: 'beauty-connie', x: 55.88, y: 66.71 },
                { battleKey: 'lass-andrea', x: 44.12, y: 74.4 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Sootopolis Gym',
                    subarea: '1F',
                    width: 32,
                    x: 67.65,
                    y: 85.58,
                },
            ],
        },
    ],
};

export default SOOTOPOLIS_GYM;
