import {
    route209Main,
    route209Tower1f,
    route209Tower2f,
    route209Tower3f,
    route209Tower4f,
    route209Tower5f,
} from '@/lib/data/renegade-platinum/maps';
import {
    GEN_4_TRUE_DOUBLE_HEIGHT,
    GEN_4_TRUE_DOUBLE_WIDTH,
} from '@/lib/static/constants';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_209: Location = {
    name: 'Route 209',
    subareas: [
        {
            name: 'Main',
            map: route209Main,
            mapAnchor: MapAnchor.BottomLeft,
            encountersKey: 'sinnoh-route-209',
            items: [
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'leppa-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'chesto-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 2,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'razz-berry',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from NPC',
                    slug: 'good-rod',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'giga-drain',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'steel-wing',
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Maylene' },
                { method: EncounterMethod.OldRod, split: 'Maylene' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
                { method: EncounterMethod.Static, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'jogger-richard',
                    x: 44.58,
                    y: 68.85,
                },
                {
                    battleKey: 'twins-ema-and-lil',
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    x: 51.61,
                    y: 75.1,
                },
                {
                    battleKey: 'poke-kid-danielle',
                    x: 63.33,
                    y: 78.22,
                },
                {
                    battleKey: 'pkmn-breeder-albert',
                    x: 55.52,
                    y: 68.85,
                },
                {
                    battleKey: 'pkmn-breeder-jennifer',
                    x: 66.46,
                    y: 61.04,
                },
                {
                    battleKey: 'jogger-raul',
                    x: 77.39,
                    y: 67.29,
                },
                {
                    battleKey: 'cowgirl-shelley',
                    x: 75.83,
                    y: 28.22,
                },
                {
                    battleKey: 'young-couple-ty-and-sue',
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    x: 77.39,
                    y: 19.63,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Hearthome City',
                    subarea: 'East Gate',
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
        },
        {
            name: 'Tower 1F',
            map: route209Tower1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-209-tower',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Main',
                    width: 32,
                    x: 50.6,
                    y: 96.3,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 2F',
                    width: 32,
                    x: 39.0,
                    y: 10.5,
                },
            ],
        },
        {
            name: 'Tower 2F',
            map: route209Tower2f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-209-tower',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'youngster-oliver',
                    x: 44.19,
                    y: 57.21,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 3F',
                    width: 32,
                    x: 29.8,
                    y: 9.1,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 1F',
                    width: 32,
                    x: 77.4,
                    y: 12.2,
                },
            ],
        },
        {
            name: 'Tower 3F',
            map: route209Tower3f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-209-tower',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'roughneck-kirby',
                    x: 26.75,
                    y: 88.07,
                },
                {
                    battleKey: 'pokefan-leonard',
                    x: 38.56,
                    y: 26.53,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 4F',
                    width: 32,
                    x: 29.4,
                    y: 9.1,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 2F',
                    width: 32,
                    x: 77.2,
                    y: 12.2,
                },
            ],
        },
        {
            name: 'Tower 4F',
            map: route209Tower4f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-209-tower',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'pokefan-rebekah',
                    x: 50.37,
                    y: 64.78,
                },
                {
                    battleKey: 'belle-and-pa-beth-and-bob',
                    customHeight: 48,
                    x: 73.99,
                    y: 84.02,
                },
                {
                    battleKey: 'young-couple-mike-and-nat',
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    x: 23.8,
                    y: 49.4,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 5F',
                    width: 32,
                    x: 29.4,
                    y: 8.9,
                },
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 3F',
                    width: 32,
                    x: 77.3,
                    y: 12.3,
                },
            ],
        },
        {
            name: 'Tower 5F',
            map: route209Tower5f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-209-tower',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'will-o-wisp',
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 209',
                    subarea: 'Tower 4F',
                    width: 32,
                    x: 69.95,
                    y: 8.9,
                },
            ],
        },
    ],
};

export default ROUTE_209;
