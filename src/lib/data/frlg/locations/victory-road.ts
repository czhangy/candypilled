import {
    victoryRoad1f,
    victoryRoad2f,
    victoryRoad3f,
} from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VICTORY_ROAD: Location = {
    name: 'Victory Road',
    subareas: [
        {
            name: '1F',
            encountersKey: 'victory-road-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Blue' }],
            map: victoryRoad1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'dragon-claw',
                    x: 60.42,
                    y: 6.82,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 52.08,
                    y: 15.91,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'full-restore',
                    x: 68.75,
                    y: 6.82,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'ultra-ball',
                    x: 52.08,
                    y: 56.82,
                },
            ],
            battles: [
                { battleKey: 'ace-trainer-f-naomi', x: 60.42, y: 28.41 },
                { battleKey: 'ace-trainer-m-rolando', x: 22.92, y: 10.23 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 23',
                    width: 32,
                    x: 47.92,
                    y: 96.59,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 14.58,
                    y: 9.09,
                },
            ],
        },
        {
            name: '2F',
            encountersKey: 'victory-road-2f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Blue' }],
            map: victoryRoad2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'guard-spec',
                    x: 34.31,
                    y: 29.55,
                },
                { count: 1, hidden: false, slug: 'hail', x: 79.41, y: 34.09 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'sandstorm',
                    x: 28.43,
                    y: 61.36,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-heal',
                    x: 50.0,
                    y: 61.36,
                },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'double-edge',
                },
            ],
            battles: [
                { battleKey: 'black-belt-daisuke', x: 40.2, y: 51.14 },
                { battleKey: 'juggler-nelson', x: 61.76, y: 73.86 },
                { battleKey: 'tamer-vincent', x: 51.96, y: 28.41 },
                { battleKey: 'juggler-gregory', x: 71.57, y: 23.86 },
                { battleKey: 'poke-maniac-dawson', x: 14.71, y: 19.32 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 23',
                    width: 32,
                    x: 94.98,
                    y: 60.23,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 2.94,
                    y: 43.18,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '3F',
                    width: 32,
                    x: 6.86,
                    y: 13.64,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '3F',
                    width: 32,
                    x: 67.65,
                    y: 40.91,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '3F',
                    width: 32,
                    x: 75.49,
                    y: 40.91,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '3F',
                    width: 32,
                    x: 71.57,
                    y: 77.27,
                },
            ],
        },
        {
            name: '3F',
            encountersKey: 'victory-road-3f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Blue' }],
            map: victoryRoad3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-revive',
                    x: 85.56,
                    y: 34.09,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'overheat',
                    x: 27.78,
                    y: 43.18,
                },
            ],
            battles: [
                { battleKey: 'ace-trainer-m-george', x: 90.0, y: 32.95 },
                { battleKey: 'ace-trainer-f-alexa', x: 47.78, y: 23.86 },
                { battleKey: 'ace-trainer-m-colby', x: 23.33, y: 78.41 },
                { battleKey: 'ace-trainer-f-caroline', x: 25.56, y: 73.86 },
                {
                    battleKey: 'double-team-ray-and-tyra',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 86.67,
                    y: 60.23,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 12.22,
                    y: 11.36,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 76.67,
                    y: 43.18,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 83.33,
                    y: 47.73,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 87.78,
                    y: 79.55,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 76.67,
                    y: 84.09,
                },
            ],
        },
    ],
};

export default VICTORY_ROAD;
