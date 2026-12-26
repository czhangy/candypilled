import {
    rocketHideoutB1f,
    rocketHideoutB2f,
    rocketHideoutB3f,
    rocketHideoutB4f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROCKET_HIDEOUT: Location = {
    name: 'Rocket Hideout',
    subareas: [
        {
            name: 'B1F',
            map: rocketHideoutB1f,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 18.52,
                    y: 48.53,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'hyper-potion',
                    x: 3.7,
                    y: 66.18,
                },
                { count: 1, hidden: true, slug: 'pp-up', x: 59.26, y: 51.47 },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-1',
                    x: 88.89,
                    y: 36.03,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-2',
                    x: 14.81,
                    y: 27.21,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-3',
                    x: 22.22,
                    y: 94.85,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-4',
                    x: 37.04,
                    y: 65.44,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-5',
                    x: 77.78,
                    y: 80.15,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon City',
                    subarea: 'Game Corner',
                    width: 32,
                    x: 38.89,
                    y: 6.25,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 68.29,
                    y: 7.72,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 60.88,
                    y: 90.07,
                },
            ],
        },
        {
            name: 'B2F',
            map: rocketHideoutB2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-speed',
                    x: 49.21,
                    y: 15.91,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'moon-stone',
                    x: 7.94,
                    y: 25.0,
                },
                { count: 1, hidden: false, slug: 'taunt', x: 17.46, y: 34.09 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-potion',
                    x: 1.59,
                    y: 65.91,
                },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-6',
                    x: 65.08,
                    y: 28.41,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B3F',
                    width: 32,
                    x: 71.23,
                    y: 11.93,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B1F',
                    width: 32,
                    x: 94.64,
                    y: 10.51,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B1F',
                    width: 32,
                    x: 78.97,
                    y: 54.83,
                },
            ],
        },
        {
            name: 'B3F',
            map: rocketHideoutB3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 57.14,
                    y: 46.3,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'frustration',
                    x: 90.48,
                    y: 53.7,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'black-glasses',
                    x: 66.67,
                    y: 90.74,
                },
                { count: 1, hidden: true, slug: 'nugget', x: 4.76, y: 12.96 },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-7',
                    x: 90.48,
                    y: 34.26,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-8',
                    x: 9.52,
                    y: 75.0,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 89.88,
                    y: 8.33,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B4F',
                    width: 32,
                    x: 64.58,
                    y: 69.44,
                },
            ],
        },
        {
            name: 'B4F',
            map: rocketHideoutB4f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'lift-key',
                    x: 13.04,
                    y: 9.62,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'silph-scope',
                    x: 86.96,
                    y: 21.15,
                },
                { count: 1, hidden: false, slug: 'snatch', x: 4.35, y: 25.0 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-ether',
                    x: 17.39,
                    y: 55.77,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'calcium',
                    x: 26.09,
                    y: 90.38,
                },
                { count: 1, hidden: true, slug: 'net-ball', x: 69.57, y: 25.0 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'nest-ball',
                    x: 95.65,
                    y: 25.0,
                },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-9',
                    x: 17.39,
                    y: 8.65,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-10',
                    x: 69.57,
                    y: 54.81,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-11',
                    x: 82.61,
                    y: 54.81,
                },
                { battleKey: 'boss-giovanni', x: 82.61, y: 16.35 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B3F',
                    width: 32,
                    x: 53.8,
                    y: 57.93,
                },
            ],
        },
    ],
};

export default ROCKET_HIDEOUT;
