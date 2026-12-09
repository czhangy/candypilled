import { sootopolisGym1f, sootopolisGymB1f } from '@/lib/data/emerald/maps';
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
                { battleKey: 'leader-juan', count: 1, slug: 'water-pulse' },
            ],
            battles: [
                {
                    battleKey: 'leader-juan',
                    x: 50.0,
                    y: 9.01,
                },
            ],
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
                {
                    battleKey: 'beauty-tiffany',
                    x: 32.35,
                    y: 24.4,
                },
                {
                    battleKey: 'beauty-olivia',
                    x: 55.88,
                    y: 28.25,
                },
                {
                    battleKey: 'lady-brianna',
                    x: 73.53,
                    y: 28.25,
                },
                {
                    battleKey: 'lass-crissy',
                    x: 26.47,
                    y: 32.09,
                },
                {
                    battleKey: 'pokefan-f-bethany',
                    x: 44.12,
                    y: 32.09,
                },
                {
                    battleKey: 'beauty-bridget',
                    x: 67.65,
                    y: 35.94,
                },
                {
                    battleKey: 'lady-daphne',
                    x: 38.24,
                    y: 51.32,
                },
                {
                    battleKey: 'pokefan-f-annika',
                    x: 61.76,
                    y: 51.32,
                },
                {
                    battleKey: 'lass-andrea',
                    x: 44.12,
                    y: 66.71,
                },
                {
                    battleKey: 'beauty-connie',
                    x: 55.88,
                    y: 74.4,
                },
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
