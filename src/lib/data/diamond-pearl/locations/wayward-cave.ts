import { waywardCave1f, waywardCaveB1f } from '@/lib/data/diamond-pearl/maps';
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
                    slug: 'earthquake',
                    x: 58.92,
                    y: 95.69,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'double-team',
                    x: 8.92,
                    y: 76.72,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 7.88,
                    y: 26.72,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 46.42,
                    y: 26.72,
                },
                { count: 1, hidden: true, slug: 'nugget', x: 75.59, y: 26.72 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'burn-heal',
                    x: 77.67,
                    y: 59.48,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-potion',
                    x: 18.29,
                    y: 75.0,
                },
                { count: 1, hidden: true, slug: 'potion', x: 45.38, y: 50.86 },
                { count: 1, hidden: true, slug: 'potion', x: 57.88, y: 71.55 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'tiny-mushroom',
                    x: 96.42,
                    y: 88.79,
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
                    height: 48,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 27.86,
                    y: 93.53,
                },
                {
                    height: 48,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 56.12,
                    y: 93.53,
                },
            ],
            encountersKey: 'wayward-cave-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
            tagPartner: [{ battleKey: 'pkmn-trainer-mira-tag' }],
            battles: [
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
                    x: 45.88,
                    y: 19.32,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-ether',
                    x: 65.03,
                    y: 35.23,
                },
                { count: 1, hidden: false, slug: 'revive', x: 69.28, y: 17.05 },
                { count: 1, hidden: true, slug: 'revive', x: 5.45, y: 21.59 },
                { count: 1, hidden: true, slug: 'stardust', x: 7.58, y: 87.5 },
            ],
            transitions: [
                {
                    height: 48,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 35.9,
                    y: 89.77,
                },
                {
                    height: 48,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 93.48,
                    y: 85.23,
                },
            ],
            encountersKey: 'wayward-cave-b1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Candice' }],
        },
    ],
};

export default WAYWARD_CAVE;
