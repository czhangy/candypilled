import {
    canalaveGym1f,
    canalaveGym2f,
    canalaveGym3f,
    canalaveGym4f,
} from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CANALAVE_GYM: Location = {
    name: 'Canalave Gym',
    subareas: [
        {
            name: '1F',
            map: canalaveGym1f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'black-belt-ricky',
                    x: 13.88,
                    y: 42.99,
                },
                {
                    battleKey: 'worker-gary',
                    x: 65.88,
                    y: 38.24,
                },
                {
                    battleKey: 'ace-trainer-m-cesar',
                    x: 85.88,
                    y: 80.99,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '4F',
                    width: 32,
                    x: 42,
                    y: 9.2,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 22,
                    y: 28.06,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 38,
                    y: 28.06,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 54,
                    y: 28.06,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 74,
                    y: 28.06,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 62,
                    y: 71.47,
                },
                {
                    height: 32,
                    location: 'Canalave City',
                    width: 32,
                    x: 41.75,
                    y: 95.74,
                },
            ],
        },
        {
            name: '2F',
            map: canalaveGym2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'worker-jackson',
                    x: 44.9,
                    y: 3.89,
                },
                {
                    battleKey: 'ace-trainer-f-breanna',
                    x: 88.23,
                    y: 11.29,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '1F',
                    width: 32,
                    x: 81.67,
                    y: 29.27,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '1F',
                    width: 32,
                    x: 81.67,
                    y: 77.47,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '1F',
                    width: 32,
                    x: 95,
                    y: 77.47,
                },
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '3F',
                    width: 32,
                    x: 15,
                    y: 92.3,
                },
            ],
        },
        {
            name: '3F',
            map: canalaveGym3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'worker-gerardo',
                    x: 24.9,
                    y: 3.87,
                },
                {
                    battleKey: 'black-belt-david',
                    x: 78.23,
                    y: 3.87,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '2F',
                    width: 32,
                    x: 95,
                    y: 29.19,
                },
            ],
        },
        {
            name: '4F',
            map: canalaveGym4f,
            mapAnchor: MapAnchor.Center,
            items: [
                { battleKey: 'leader-byron', count: 1, slug: 'flash-cannon' },
            ],
            battles: [
                {
                    battleKey: 'leader-byron',
                    x: 51.56,
                    y: 3.85,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Gym',
                    subarea: '1F',
                    width: 32,
                    x: 21.67,
                    y: 29.75,
                },
            ],
        },
    ],
};

export default CANALAVE_GYM;
