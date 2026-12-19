import {
    lostTower1f,
    lostTower2f,
    lostTower3f,
    lostTower4f,
    lostTower5f,
    route209Main,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const WALKING_MAYLENE = [{ method: EncounterMethod.Walking, split: 'Maylene' }];

const ROUTE_209: Location = {
    name: 'Route 209',
    subareas: [
        {
            name: 'Main',
            map: route209Main,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                { count: 1, hidden: false, slug: 'honey', x: 24.22, y: 57.03 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-accuracy',
                    x: 71.09,
                    y: 75.78,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'steel-wing',
                    x: 94.53,
                    y: 32.03,
                },
                { count: 1, hidden: false, slug: 'calcium', x: 57.03, y: 3.91 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'giga-drain',
                    x: 88.28,
                    y: 85.16,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'tiny-mushroom',
                    x: 67.97,
                    y: 49.22,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'awakening',
                    x: 83.59,
                    y: 35.16,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-potion',
                    x: 66.41,
                    y: 60.16,
                },
                { count: 1, hidden: true, slug: 'revive', x: 55.47, y: 71.09 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'leppa-berry',
                    x: 28.91,
                    y: 63.28,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'chesto-berry',
                    x: 30.47,
                    y: 63.28,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 85.16,
                    y: 39.84,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 86.72,
                    y: 39.84,
                },
                { count: 1, npc: true, slug: 'good-rod', x: 32.08, y: 86.04 },
            ],
            encountersKey: 'sinnoh-route-209',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Maylene' },
                { method: EncounterMethod.OldRod, split: 'Maylene' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
                { method: EncounterMethod.Static, split: 'Maylene' },
                { method: EncounterMethod.Surf, split: 'Byron' },
            ],
            battles: [
                {
                    battleKey: 'pkmn-breeder-m-albert',
                    x: 16.46,
                    y: 82.91,
                },
                {
                    battleKey: 'jogger-richard',
                    x: 44.58,
                    y: 68.85,
                },
                {
                    customWidth: 36,
                    battleKey: 'twins-emma-and-lil',
                    x: 51.61,
                    y: 75.1,
                },
                {
                    battleKey: 'poke-kid-danielle',
                    x: 63.33,
                    y: 78.22,
                },
                {
                    battleKey: 'jogger-raul',
                    x: 77.39,
                    y: 67.29,
                },
                {
                    battleKey: 'pkmn-breeder-f-jennifer',
                    x: 66.46,
                    y: 61.04,
                },
                {
                    battleKey: 'cowgirl-shelley',
                    x: 75.83,
                    y: 28.22,
                },
                {
                    customHeight: 45,
                    battleKey: 'young-couple-ty-and-sue',
                    x: 77.39,
                    y: 19.63,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Hearthome City',
                    width: 20,
                    x: -0.98,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Solaceon Town',
                    width: 1024,
                    x: 50,
                    y: -0.98,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 1F',
                    width: 32,
                    x: 88.28,
                    y: 14.84,
                },
            ],
        },
        {
            name: 'Tower 1F',
            map: lostTower1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Main',
                    width: 32,
                    x: 49.28,
                    y: 96.22,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 2F',
                    width: 32,
                    x: 38.65,
                    y: 15.14,
                },
            ],
            encountersKey: 'lost-tower-1f',
            methodSplits: WALKING_MAYLENE,
        },
        {
            name: 'Tower 2F',
            map: lostTower2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'oval-stone',
                    x: 57.97,
                    y: 46.82,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'stardust',
                    x: 88.89,
                    y: 93.98,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 3F',
                    width: 32,
                    x: 38.65,
                    y: 15.38,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 1F',
                    width: 32,
                    x: 69.57,
                    y: 20.88,
                },
            ],
            encountersKey: 'lost-tower-2f',
            methodSplits: WALKING_MAYLENE,
            battles: [
                {
                    battleKey: 'youngster-oliver',
                    x: 57.37,
                    y: 64.6,
                },
            ],
        },
        {
            name: 'Tower 3F',
            map: lostTower3f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'revive', x: 3.86, y: 87.24 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 4F',
                    width: 32,
                    x: 38.65,
                    y: 15.38,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 2F',
                    width: 32,
                    x: 69.57,
                    y: 20.88,
                },
            ],
            encountersKey: 'lost-tower-3f',
            methodSplits: WALKING_MAYLENE,
            battles: [
                {
                    battleKey: 'roughneck-kirby',
                    x: 34.18,
                    y: 91.05,
                },
                {
                    battleKey: 'pokefan-m-leonard',
                    x: 49.64,
                    y: 37.15,
                },
            ],
        },
        {
            name: 'Tower 4F',
            map: lostTower4f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'return', x: 42.51, y: 80.51 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 57.97,
                    y: 53.56,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 5F',
                    width: 32,
                    x: 38.65,
                    y: 15.38,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 3F',
                    width: 32,
                    x: 69.57,
                    y: 20.88,
                },
            ],
            encountersKey: 'lost-tower-4f',
            methodSplits: WALKING_MAYLENE,
            battles: [
                {
                    battleKey: 'pokefan-f-rebekah',
                    x: 65.94,
                    y: 71.57,
                },
                {
                    customHeight: 41,
                    battleKey: 'belle-and-pa-beth-and-bob',
                    x: 96.86,
                    y: 87.58,
                },
                {
                    customWidth: 36,
                    battleKey: 'young-couple-mike-and-nat',
                    x: 31.16,
                    y: 58.1,
                },
            ],
        },
        {
            name: 'Tower 5F',
            map: lostTower5f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, npc: true, slug: 'strength', x: 50.24, y: 55.45 },
                {
                    count: 1,
                    npc: true,
                    slug: 'cleanse-tag',
                    x: 57.93,
                    y: 55.45,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 4F',
                    width: 32,
                    x: 69.71,
                    y: 14.55,
                },
            ],
            encountersKey: 'lost-tower-5f',
            methodSplits: WALKING_MAYLENE,
        },
    ],
};

export default ROUTE_209;
