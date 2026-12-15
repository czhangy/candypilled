import {
    ironIsland1f,
    ironIslandB1fEast,
    ironIslandB1fWest,
    ironIslandB2fEast,
    ironIslandB2fWest,
    ironIslandB3f,
    ironIslandExterior,
    ironIslandRuins,
} from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const IRON_ISLAND: Location = {
    name: 'Iron Island',
    subareas: [
        {
            name: 'Exterior',
            map: ironIslandExterior,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'iron-island-outside',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
            ],
            battles: [
                {
                    battleKey: 'pkmn-trainer-riley',
                    x: 67.29,
                    y: 31.45,
                },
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
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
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
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B1F West',
                    width: 32,
                    x: 22.6,
                    y: 31.82,
                },
                {
                    height: 32,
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
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
            battles: [
                {
                    battleKey: 'camper-lawrence',
                    x: 64.06,
                    y: 72.57,
                },
            ],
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
        },
        {
            name: 'B1F East',
            map: ironIslandB1fEast,
            mapAnchor: MapAnchor.Top,
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
            battles: [
                {
                    battleKey: 'picnicker-summer',
                    x: 75.81,
                    y: 53.1,
                },
            ],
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
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B2F West',
                    width: 32,
                    x: 21.08,
                    y: 87.19,
                },
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B2F East',
                    width: 32,
                    x: 77.84,
                    y: 87.19,
                },
            ],
        },
        {
            name: 'B2F East',
            map: ironIslandB2fEast,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
            battles: [
                {
                    battleKey: 'worker-noel',
                    x: 22.66,
                    y: 21.09,
                },
                {
                    battleKey: 'worker-braden',
                    x: 7.66,
                    y: 79.43,
                },
            ],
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
        },
        {
            name: 'B2F West',
            map: ironIslandB2fWest,
            mapAnchor: MapAnchor.TopRight,
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
            tagPartner: [{ battleKey: 'pkmn-trainer-riley-tag' }],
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
                    battleKey: 'worker-quentin',
                    x: 37.94,
                    y: 47.18,
                },
                {
                    battleKey: 'worker-brendon',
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
                    battleKey: 'galactic-grunt-and-galactic-grunt-iron-island',
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    x: 47.71,
                    y: 76.35,
                },
            ],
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
        },
        {
            name: 'B3F',
            map: ironIslandB3f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'iron-island-inside',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Byron' }],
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
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'Ruins',
                    width: 32,
                    x: 76.07,
                    y: 6.85,
                },
            ],
        },
        {
            name: 'Ruins',
            map: ironIslandRuins,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'metal-coat',
                    x: 41.67,
                    y: 41.67,
                },
                { count: 1, hidden: true, slug: 'nugget', x: 19.44, y: 36.11 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Iron Island',
                    subarea: 'B3F',
                    width: 32,
                    x: 41.67,
                    y: 73.44,
                },
            ],
        },
    ],
};

export default IRON_ISLAND;
