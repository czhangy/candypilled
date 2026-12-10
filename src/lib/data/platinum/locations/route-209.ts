import {
    lostTower1f,
    lostTower2f,
    lostTower3f,
    lostTower4f,
    lostTower5f,
    route209,
} from '@/lib/data/platinum/maps';
import {
    GEN_4_TRUE_DOUBLE_HEIGHT,
    GEN_4_TRUE_DOUBLE_WIDTH,
} from '@/lib/static/constants';
import { EncounterMethod, FieldCondition, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_209: Location = {
    name: 'Route 209',
    subareas: [
        {
            name: 'Main',
            map: route209,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'great-ball',
                    x: 24.22,
                    y: 57.03,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'hyper-potion',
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
                { count: 1, hidden: false, slug: 'ether', x: 69.53, y: 49.22 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'stardust',
                    x: 83.59,
                    y: 35.16,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 16.41,
                    y: 66.41,
                },
                { count: 1, hidden: true, slug: 'revive', x: 60.16, y: 60.16 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-repel',
                    x: 42.97,
                    y: 78.91,
                },
                { count: 1, npc: true, slug: 'good-rod', x: 32.08, y: 86.04 },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Hearthome City',
                    subarea: 'Gate',
                    width: 20,
                    x: -0.98,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Solaceon Town',
                    width: 1024,
                    x: 50.0,
                    y: -0.98,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 1F',
                    width: 32,
                    x: 88.28,
                    y: 13.67,
                },
            ],
            encountersKey: 'sinnoh-route-209',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Maylene' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.OldRod, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
                { method: EncounterMethod.Static, split: 'Maylene' },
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
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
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
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    battleKey: 'young-couple-ty-and-sue',
                    x: 77.39,
                    y: 19.63,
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
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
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
                    y: 43.79,
                },
                { count: 3, hidden: true, slug: 'honey', x: 73.43, y: 84.2 },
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
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'youngster-oliver',
                    x: 57.75,
                    y: 62,
                },
            ],
        },
        {
            name: 'Tower 3F',
            map: lostTower3f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'revive', x: 3.86, y: 87.91 },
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
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'roughneck-kirby',
                    x: 34.3,
                    y: 91.67,
                    fieldCondition: FieldCondition.Fog,
                },
                {
                    battleKey: 'pokefan-m-leonard',
                    x: 49.76,
                    y: 37.8,
                    fieldCondition: FieldCondition.Fog,
                },
            ],
        },
        {
            name: 'Tower 4F',
            map: lostTower4f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'return', x: 42.51, y: 82.07 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 11.59,
                    y: 75.26,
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
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'pokefan-f-rebekah',
                    x: 65.22,
                    y: 70.96,
                    fieldCondition: FieldCondition.Fog,
                },
                {
                    customHeight: 40,
                    battleKey: 'belle-and-pa-beth-and-bob',
                    x: 96.14,
                    y: 87.98,
                    fieldCondition: FieldCondition.Fog,
                },
                {
                    customWidth: 36,
                    battleKey: 'young-couple-mike-and-nat',
                    x: 30.43,
                    y: 57.34,
                    fieldCondition: FieldCondition.Fog,
                },
            ],
        },
        {
            name: 'Tower 5F',
            map: lostTower5f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, npc: true, slug: 'spell-tag', x: 50.48, y: 59.03 },
                {
                    count: 1,
                    npc: true,
                    slug: 'cleanse-tag',
                    x: 58.21,
                    y: 59.03,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 4F',
                    width: 32,
                    x: 69.71,
                    y: 20.6,
                },
            ],
            encountersKey: 'lost-tower-5f',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
        },
    ],
};

export default ROUTE_209;
