import {
    waywardCave1f,
    waywardCaveB1f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const WAYWARD_CAVE: Location = {
    name: 'Wayward Cave',
    subareas: [
        {
            name: '1F',
            map: waywardCave1f,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'king-s-rock',
                    x: 59.9,
                    y: 92.24,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'double-team',
                    x: 8.85,
                    y: 76.72,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'focus-band',
                    x: 7.81,
                    y: 26.72,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'dusk-stone',
                    x: 46.35,
                    y: 26.72,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'yellow-shard',
                    x: 75.52,
                    y: 26.72,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 77.6,
                    y: 59.48,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'red-shard',
                    x: 18.23,
                    y: 75.0,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'green-shard',
                    x: 45.31,
                    y: 50.86,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-potion',
                    x: 57.81,
                    y: 71.55,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'blue-shard',
                    x: 96.35,
                    y: 88.79,
                },
                {
                    count: 99,
                    npc: true,
                    slug: 'dazzling-gleam',
                    x: 43.26,
                    y: 89.76,
                },
            ],
            encountersKey: 'wayward-cave',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Fantina' }],
            tagPartner: [{ battleKey: 'pkmn-trainer-mira-tag' }],
            battles: [
                {
                    battleKey: 'pkmn-trainer-mira',
                    x: 40.14,
                    y: 72.52,
                },
                {
                    battleKey: 'hiker-reginald',
                    x: 18.26,
                    y: 65.62,
                },
                {
                    battleKey: 'hiker-lorenzo',
                    x: 21.39,
                    y: 65.62,
                },
                {
                    battleKey: 'lass-cassidy',
                    x: 2.64,
                    y: 72.52,
                },
                {
                    battleKey: 'youngster-wayne',
                    x: 5.76,
                    y: 72.52,
                },
                {
                    battleKey: 'camper-diego',
                    x: 2.64,
                    y: 24.25,
                },
                {
                    battleKey: 'picnicker-tori',
                    x: 5.76,
                    y: 24.25,
                },
                {
                    battleKey: 'picnicker-ana',
                    x: 76.6,
                    y: 51.83,
                },
                {
                    battleKey: 'camper-parker',
                    x: 80.76,
                    y: 51.83,
                },
                {
                    battleKey: 'collector-terry',
                    x: 95.35,
                    y: 82.87,
                },
                {
                    battleKey: 'ruin-maniac-gerald',
                    x: 97.43,
                    y: 82.87,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 206',
                    width: 32,
                    x: 31.77,
                    y: 96.66,
                },
                {
                    height: 32,
                    location: 'Route 206',
                    width: 32,
                    x: 43.23,
                    y: 93.75,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 27.86,
                    y: 93.53,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 56.12,
                    y: 93.53,
                },
            ],
        },
        {
            name: 'B1F',
            map: waywardCaveB1f,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'grip-claw',
                    x: 45.74,
                    y: 19.32,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-ether',
                    x: 64.89,
                    y: 35.23,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 69.15,
                    y: 17.05,
                },
                { count: 1, hidden: true, slug: 'stardust', x: 5.32, y: 21.59 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'dusk-stone',
                    x: 7.45,
                    y: 87.5,
                },
            ],
            encountersKey: 'wayward-cave',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Fantina' }],
            transitions: [
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 35.9,
                    y: 89.77,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 93.48,
                    y: 85.23,
                },
            ],
        },
    ],
};

export default WAYWARD_CAVE;
