import {
    silphCo1f,
    silphCo2f,
    silphCo3f,
    silphCo4f,
    silphCo5f,
    silphCo6f,
    silphCo7f,
    silphCo8f,
    silphCo9f,
    silphCo10f,
    silphCo11f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SILPH_CO: Location = {
    name: 'Silph Co.',
    subareas: [
        {
            name: '1F',
            map: silphCo1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '2F',
            map: silphCo2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-23',
                    x: 56.94,
                    y: 64.77,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-24',
                    x: 81.94,
                    y: 55.68,
                },
                { battleKey: 'scientist-jerry', x: 79.17, y: 82.95 },
                { battleKey: 'scientist-connor', x: 15.28, y: 87.5 },
            ],
        },
        {
            name: '3F',
            map: silphCo3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-25',
                    x: 70.83,
                    y: 42.05,
                },
                { battleKey: 'scientist-jose', x: 12.5, y: 55.68 },
            ],
        },
        {
            name: '4F',
            map: silphCo4f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-26',
                    x: 29.17,
                    y: 87.5,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-27',
                    x: 93.06,
                    y: 73.86,
                },
                { battleKey: 'scientist-rodney', x: 40.28, y: 37.5 },
            ],
        },
        {
            name: '5F',
            map: silphCo5f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-28',
                    x: 26.39,
                    y: 96.59,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-29',
                    x: 98.61,
                    y: 32.95,
                },
                { battleKey: 'juggler-dalton', x: 65.28, y: 60.23 },
                { battleKey: 'scientist-beau', x: 31.94, y: 28.41 },
            ],
        },
        {
            name: '6F',
            map: silphCo6f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-30',
                    x: 69.35,
                    y: 27.63,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-31',
                    x: 59.68,
                    y: 90.79,
                },
                { battleKey: 'scientist-taylor', x: 30.65, y: 59.21 },
            ],
        },
        {
            name: '7F',
            encountersKey: 'silph-co-7f',
            map: silphCo7f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-33',
                    x: 79.03,
                    y: 27.63,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-34',
                    x: 79.03,
                    y: 80.26,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-35',
                    x: 43.55,
                    y: 22.37,
                },
                { battleKey: 'scientist-joshua', x: 11.29, y: 69.74 },
                { battleKey: 'rival-blue-silph-co', x: 8.06, y: 32.89 },
            ],
        },
        {
            name: '8F',
            map: silphCo8f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-32',
                    x: 91.94,
                    y: 27.63,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-36',
                    x: 33.87,
                    y: 90.79,
                },
                { battleKey: 'scientist-parker', x: 30.65, y: 22.37 },
            ],
        },
        {
            name: '9F',
            map: silphCo9f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-37',
                    x: 4.84,
                    y: 32.89,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-38',
                    x: 50.0,
                    y: 96.05,
                },
                { battleKey: 'scientist-ed', x: 85.48, y: 85.53 },
            ],
        },
        {
            name: '10F',
            map: silphCo10f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-39',
                    x: 2.94,
                    y: 69.74,
                },
                { battleKey: 'scientist-travis', x: 14.71, y: 38.16 },
            ],
        },
        {
            name: '11F',
            map: silphCo11f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-40',
                    x: 97.06,
                    y: 61.25,
                },
                {
                    battleKey: 'team-rocket-grunt-m-silph-co-41',
                    x: 14.71,
                    y: 96.25,
                },
                { battleKey: 'boss-giovanni-silph-co', x: 38.24, y: 71.25 },
            ],
        },
    ],
};

export default SILPH_CO;
