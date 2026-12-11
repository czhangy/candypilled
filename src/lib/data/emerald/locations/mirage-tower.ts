import {
    mirageTower1f,
    mirageTower2f,
    mirageTower3f,
    mirageTower4f,
} from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MIRAGE_TOWER: Location = {
    name: 'Mirage Tower',
    subareas: [
        {
            name: '1F',
            map: mirageTower1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '2F',
                    width: 32,
                    x: 73.81,
                    y: 12.13,
                },
                {
                    height: 32,
                    location: 'Route 111',
                    subarea: 'Desert',
                    width: 32,
                    x: 50.0,
                    y: 89.71,
                },
            ],
        },
        {
            name: '2F',
            map: mirageTower2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '1F',
                    width: 32,
                    x: 73.81,
                    y: 14.71,
                },
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '3F',
                    width: 32,
                    x: 88.1,
                    y: 70.96,
                },
            ],
        },
        {
            name: '3F',
            map: mirageTower3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '4F',
                    width: 32,
                    x: 11.9,
                    y: 23.9,
                },
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '2F',
                    width: 32,
                    x: 88.1,
                    y: 73.53,
                },
            ],
        },
        {
            name: '4F',
            map: mirageTower4f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'root-fossil',
                    x: 42.31,
                    y: 45,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'claw-fossil',
                    x: 57.69,
                    y: 45,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '3F',
                    width: 32,
                    x: 11.54,
                    y: 45.0,
                },
            ],
        },
    ],
};

export default MIRAGE_TOWER;
