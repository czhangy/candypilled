import {
    route109Beach,
    route109Ocean,
    route109SeashoreHouse,
} from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_109_METHOD_SPLITS = [
    { method: EncounterMethod.OldRod, split: 'Brawly' },
    { method: EncounterMethod.GoodRod, split: 'Winona' },
    { method: EncounterMethod.SuperRod, split: 'Winona' },
    { method: EncounterMethod.Surf, split: 'Winona' },
];

const ROUTE_109: Location = {
    name: 'Route 109',
    subareas: [
        {
            name: 'Beach',
            map: route109Beach,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: true, slug: 'revive', x: 41.25, y: 87.04 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 83.75,
                    y: 20.37,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 23.75,
                    y: 38.89,
                },
                { count: 1, hidden: true, slug: 'ether', x: 71.25, y: 75.93 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 33.75,
                    y: 61.11,
                },
                { count: 1, npc: true, slug: 'soft-sand', x: 63.75, y: 64.24 },
            ],
            encountersKey: 'hoenn-route-109',
            methodSplits: ROUTE_109_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'sailor-huey',
                    x: 48.75,
                    y: 71.64,
                },
                {
                    battleKey: 'sailor-edmond',
                    x: 36.25,
                    y: 42.01,
                },
                {
                    battleKey: 'tuber-m-ricky',
                    x: 53.75,
                    y: 42.01,
                },
                {
                    battleKey: 'tuber-f-lola',
                    x: 71.25,
                    y: 30.9,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 109',
                    subarea: 'Ocean',
                    width: 640,
                    x: 50,
                    y: 102.31,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Slateport City',
                    subarea: 'City',
                    width: 640,
                    x: 50,
                    y: -2.31,
                },
                {
                    height: 32,
                    location: 'Route 109',
                    subarea: 'Seashore House',
                    width: 32,
                    x: 31.25,
                    y: 19.21,
                },
                {
                    height: 32,
                    location: 'Dewford Town',
                    width: 32,
                    x: 53.75,
                    y: 90.74,
                },
            ],
        },
        {
            name: 'Seashore House',
            map: route109SeashoreHouse,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 6, npc: true, slug: 'soda-pop', x: 43.33, y: 23.44 },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [{ cost: 300, slug: 'soda-pop' }],
                    name: 'Seashore House',
                },
            ],
            battles: [
                {
                    battleKey: 'tuber-m-simon',
                    x: 96.67,
                    y: 93.44,
                },
                {
                    battleKey: 'beauty-johanna',
                    x: 70,
                    y: 53.44,
                },
                {
                    battleKey: 'sailor-dwayne',
                    x: 16.67,
                    y: 33.44,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 109',
                    subarea: 'Beach',
                    width: 32,
                    x: 46.67,
                    y: 95,
                },
            ],
        },
        {
            name: 'Ocean',
            map: route109Ocean,
            mapAnchor: MapAnchor.Left,
            items: [
                { count: 1, hidden: false, slug: 'pp-up', x: 68.75, y: 65.15 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 21.25,
                    y: 46.97,
                },
            ],
            encountersKey: 'hoenn-route-109',
            methodSplits: ROUTE_109_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'young-couple-mel-and-paul',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 22.34,
                    y: 43.3,
                },
                {
                    battleKey: 'fisherman-carter',
                    x: 38.75,
                    y: 76.8,
                },
                {
                    battleKey: 'swimmer-f-alice',
                    x: 63.75,
                    y: 46.5,
                },
                {
                    battleKey: 'swimmer-m-david',
                    x: 31.25,
                    y: 28.31,
                },
                {
                    battleKey: 'tuber-f-gwen',
                    x: 73.75,
                    y: 16.19,
                },
                {
                    battleKey: 'tuber-f-carmen',
                    x: 71.25,
                    y: 13.16,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 109',
                    subarea: 'Beach',
                    width: 640,
                    x: 50,
                    y: -1.89,
                },
                {
                    direction: 'left',
                    height: 528,
                    location: 'Route 108',
                    width: 20,
                    x: -1.56,
                    y: 50,
                },
            ],
        },
    ],
};

export default ROUTE_109;
