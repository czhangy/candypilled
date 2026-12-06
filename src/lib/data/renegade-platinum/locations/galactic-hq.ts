import {
    galacticHq1f,
    galacticHq2f,
    galacticHq3f,
    galacticHq4f,
    galacticHqPixieRoom,
    galacticHqWarehouse,
} from '@/lib/data/renegade-platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GALACTIC_HQ: Location = {
    name: 'Galactic HQ',
    subareas: [
        {
            name: 'Warehouse',
            map: galacticHqWarehouse,
            mapAnchor: MapAnchor.Left,
            items: [
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'galactic-key',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'snatch',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'fly',
                },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-warehouse-1',
                    x: 47.63,
                    y: 72.09,
                },
                {
                    battleKey: 'galactic-grunt-m-warehouse-2',
                    x: 84.98,
                    y: 43.31,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 1.36,
                    y: 81.12,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 61.37,
                    y: 6.47,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 98.72,
                    y: 6.47,
                },
            ],
        },
        {
            name: '1F',
            map: galacticHq1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'frustration',
                },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-f-hq-1f',
                    x: 77.95,
                    y: 21.37,
                },
                {
                    battleKey: 'scientist-fredrick',
                    x: 31.74,
                    y: 16.53,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 14.42,
                    y: 97.27,
                },
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 54.69,
                    y: 97.27,
                },
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 79.81,
                    y: 97.27,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '2F',
                    width: 32,
                    x: 9.5,
                    y: 5.45,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '2F',
                    width: 32,
                    x: 48.08,
                    y: 5.45,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '2F',
                    width: 32,
                    x: 32.81,
                    y: 58.64,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: 'Warehouse',
                    width: 32,
                    x: 17.43,
                    y: 5.45,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: 'Warehouse',
                    width: 32,
                    x: 84.74,
                    y: 5.45,
                },
            ],
        },
        {
            name: '2F',
            map: galacticHq2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'galactic-grunt-m-hq-2f-1',
                    x: 18.33,
                    y: 16.41,
                },
                {
                    battleKey: 'galactic-grunt-m-hq-2f-2',
                    x: 39.48,
                    y: 65.49,
                },
                {
                    battleKey: 'galactic-grunt-f-hq-2f-3',
                    x: 49.1,
                    y: 65.49,
                },
                {
                    battleKey: 'scientist-darrius',
                    x: 60.64,
                    y: 16.41,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 9.86,
                    y: 5.52,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 47.84,
                    y: 5.52,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 21.09,
                    y: 44.79,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '3F',
                    width: 32,
                    x: 24.88,
                    y: 5.52,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '3F',
                    width: 32,
                    x: 92.43,
                    y: 5.52,
                },
            ],
        },
        {
            name: '3F',
            map: galacticHq3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'galactic-grunt-m-hq-3f-1',
                    x: 6.79,
                    y: 17.72,
                },
                {
                    battleKey: 'galactic-grunt-m-hq-3f-2',
                    x: 16.41,
                    y: 85.6,
                },
                {
                    battleKey: 'galactic-grunt-f-hq-3f-3',
                    x: 79.87,
                    y: 3.18,
                },
                {
                    battleKey: 'galactic-grunt-m-hq-3f-4',
                    x: 79.87,
                    y: 22.57,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '2F',
                    width: 32,
                    x: 25.12,
                    y: 6.67,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '2F',
                    width: 32,
                    x: 92.19,
                    y: 6.67,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '4F',
                    width: 32,
                    x: 21.21,
                    y: 45.15,
                },
            ],
        },
        {
            name: '4F',
            map: galacticHq4f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'galactic-boss-cyrus',
                    x: 34.3,
                    y: 34.21,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '3F',
                    width: 32,
                    x: 5.11,
                    y: 79.77,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: 'Pixie Room',
                    width: 32,
                    x: 97.73,
                    y: 6.87,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 93.32,
                    y: 91.03,
                },
            ],
        },
        {
            name: 'Pixie Room',
            map: galacticHqPixieRoom,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'commander-saturn-galactic-hq',
                    x: 50.1,
                    y: 29.57,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '4F',
                    width: 32,
                    x: 49.79,
                    y: 95.7,
                },
            ],
        },
    ],
};

export default GALACTIC_HQ;
