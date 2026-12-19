import {
    ironIsland1f,
    ironIslandB1fEast,
    ironIslandB1fWest,
    ironIslandB2fEast,
    ironIslandB2fWest,
    ironIslandB3f,
    ironIslandExterior,
} from '@/lib/data/diamond-pearl/maps';
import { GEN_4_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CAVE_BYRON = [{ method: EncounterMethod.Cave, split: 'Byron' }];

const IRON_ISLAND: Location = {
    name: 'Iron Island',
    subareas: [
        {
            name: 'Exterior',
            map: ironIslandExterior,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-ether',
                    x: 57.81,
                    y: 76.56,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'metal-coat',
                    x: 48.44,
                    y: 60.94,
                },
            ],
            encountersKey: 'iron-island-area',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Canalave City',
                    width: 32,
                    x: 11.23,
                    y: 68.95,
                },
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: '1F',
                    width: 32,
                    x: 67.38,
                    y: 29.3,
                },
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B3F',
                    width: 32,
                    x: 27.15,
                    y: 29.3,
                },
            ],
        },
        {
            name: '1F',
            map: ironIsland1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'iron-island-1f',
            methodSplits: CAVE_BYRON,
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'Exterior',
                    width: 32,
                    x: 50,
                    y: 89.77,
                },
                {
                    height: 48,
                    location: 'Iron Island',
                    subarea: 'B1F West',
                    width: 32,
                    x: 22.6,
                    y: 31.82,
                },
                {
                    height: 48,
                    location: 'Iron Island',
                    subarea: 'B1F East',
                    width: 32,
                    x: 76.92,
                    y: 31.82,
                },
            ],
        },
        {
            name: 'B1F West',
            map: ironIslandB1fWest,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'iron-ball',
                    x: 30.56,
                    y: 36.11,
                },
            ],
            encountersKey: 'iron-island-b1f-left',
            methodSplits: CAVE_BYRON,
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: '1F',
                    width: 32,
                    x: 94.44,
                    y: 19.79,
                },
            ],
            battles: [
                {
                    battleKey: 'camper-lawrence',
                    x: 64.06,
                    y: 72.57,
                },
            ],
        },
        {
            name: 'B1F East',
            map: ironIslandB1fEast,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-repel',
                    x: 92.97,
                    y: 51.24,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 10.81,
                    y: 57.85,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'tiny-mushroom',
                    x: 84.32,
                    y: 54.55,
                },
            ],
            encountersKey: 'iron-island-b1f-right',
            methodSplits: CAVE_BYRON,
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: '1F',
                    width: 32,
                    x: 3.78,
                    y: 9.92,
                },
                {
                    height: 48,
                    location: 'Iron Island',
                    subarea: 'B2F West',
                    width: 32,
                    x: 21.08,
                    y: 87.19,
                },
                {
                    height: 48,
                    location: 'Iron Island',
                    subarea: 'B2F East',
                    width: 32,
                    x: 77.84,
                    y: 87.19,
                },
            ],
            battles: [
                {
                    battleKey: 'picnicker-summer',
                    x: 75.81,
                    y: 53.1,
                },
            ],
        },
        {
            name: 'B2F East',
            map: ironIslandB2fEast,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-ether',
                    x: 82.5,
                    y: 10.42,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'iron-tail',
                    x: 37.5,
                    y: 72.92,
                },
                { count: 1, hidden: true, slug: 'iron', x: 62.5, y: 72.92 },
            ],
            encountersKey: 'iron-island-b2f-right',
            methodSplits: CAVE_BYRON,
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B1F East',
                    width: 32,
                    x: 4.38,
                    y: 13.54,
                },
            ],
            battles: [
                {
                    battleKey: 'worker-willy',
                    x: 22.66,
                    y: 21.09,
                },
                {
                    battleKey: 'worker-braden',
                    x: 7.66,
                    y: 79.43,
                },
            ],
        },
        {
            name: 'B2F West',
            map: ironIslandB2fWest,
            mapAnchor: MapAnchor.TopRight,
            items: [
                { count: 1, hidden: false, slug: 'magnet', x: 94.05, y: 29.18 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'ultra-ball',
                    x: 23.21,
                    y: 6.59,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-potion',
                    x: 13.44,
                    y: 31.06,
                },
                { count: 1, hidden: false, slug: 'hp-up', x: 52.52, y: 72.47 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'iron-plate',
                    x: 79.39,
                    y: 76.24,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'full-restore',
                    x: 47.63,
                    y: 27.29,
                },
                { count: 1, hidden: true, slug: 'revive', x: 54.96, y: 59.29 },
            ],
            encountersKey: 'iron-island-b2f-left',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Byron' },
                { method: EncounterMethod.Egg, split: 'Byron' },
            ],
            tagPartner: [{ battleKey: 'pkmn-trainer-riley-tag' }],
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B1F East',
                    width: 32,
                    x: 97.86,
                    y: 5.88,
                },
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B3F',
                    width: 32,
                    x: 33.89,
                    y: 91.18,
                },
            ],
            battles: [
                {
                    battleKey: 'hiker-damon',
                    x: 64.81,
                    y: 3.88,
                },
                {
                    battleKey: 'hiker-maurice',
                    x: 52.6,
                    y: 7.65,
                },
                {
                    battleKey: 'black-belt-kendal',
                    x: 89.24,
                    y: 34,
                },
                {
                    battleKey: 'battle-girl-tyler',
                    x: 89.24,
                    y: 39.65,
                },
                {
                    battleKey: 'worker-brendon',
                    x: 37.94,
                    y: 47.18,
                },
                {
                    battleKey: 'worker-quentin',
                    x: 35.5,
                    y: 52.82,
                },
                {
                    battleKey: 'ace-trainer-m-jonah',
                    x: 57.48,
                    y: 58.47,
                },
                {
                    battleKey: 'ace-trainer-f-brenda',
                    x: 67.25,
                    y: 58.47,
                },
                {
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    battleKey: 'galactic-grunt-m-iron-island',
                    x: 47.71,
                    y: 76.35,
                },
            ],
        },
        {
            name: 'B3F',
            map: ironIslandB3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'shiny-stone',
                    x: 76.07,
                    y: 37.38,
                },
            ],
            encountersKey: 'iron-island-b3f',
            methodSplits: CAVE_BYRON,
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'Exterior',
                    width: 32,
                    x: 5.9,
                    y: 26.48,
                },
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B2F West',
                    width: 32,
                    x: 81.97,
                    y: 76.95,
                },
            ],
        },
    ],
};

export default IRON_ISLAND;
