import {
    route109Beach,
    route109Ocean,
    route109SeashoreHouse,
} from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_109: Location = {
    name: 'Route 109',
    subareas: [
        {
            name: 'Beach',
            map: route109Beach,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'potion', x: 63.75, y: 24.07 },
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
                { count: 1, npc: true, slug: 'soft-sand', x: 63.75, y: 67.94 },
            ],
            encountersKey: 'hoenn-route-109',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'sailor-huey',
                    x: 38.75,
                    y: 64.24,
                },
                {
                    battleKey: 'tuber-f-hailey',
                    x: 43.75,
                    y: 49.42,
                },
                {
                    battleKey: 'sailor-edmond',
                    x: 61.25,
                    y: 49.42,
                },
                {
                    battleKey: 'tuber-m-ricky',
                    x: 48.75,
                    y: 38.31,
                },
                {
                    battleKey: 'tuber-f-lola',
                    x: 56.25,
                    y: 27.2,
                },
                {
                    battleKey: 'tuber-m-chandler',
                    x: 68.75,
                    y: 27.2,
                },
            ],
            transitions: [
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
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 109',
                    subarea: 'Ocean',
                    width: 640,
                    x: 50,
                    y: 102.31,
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
                    y: 95.0,
                },
            ],
        },
        {
            name: 'Ocean',
            map: route109Ocean,
            mapAnchor: MapAnchor.Left,
            items: [
                { count: 1, hidden: false, slug: 'pp-up', x: 68.75, y: 54.17 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 21.25,
                    y: 43.06,
                },
            ],
            encountersKey: 'hoenn-route-109',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'young-couple-mel-and-paul',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 22.5,
                    y: 39.84,
                },
                {
                    battleKey: 'bird-keeper-elijah',
                    x: 43.75,
                    y: 81.51,
                },
                {
                    battleKey: 'fisherman-carter',
                    x: 53.75,
                    y: 81.51,
                },
                {
                    battleKey: 'swimmer-f-alice',
                    x: 63.75,
                    y: 34.29,
                },
                {
                    battleKey: 'swimmer-m-david',
                    x: 31.25,
                    y: 25.95,
                },
                {
                    battleKey: 'tuber-f-gwen',
                    x: 73.75,
                    y: 14.84,
                },
                {
                    battleKey: 'tuber-f-austina',
                    x: 71.25,
                    y: 12.07,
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
                    y: -1.74,
                },
                {
                    direction: 'left',
                    height: 576,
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
