import {
    abandonedShip1f,
    abandonedShipB1f,
    abandonedShipCaptainsOffice,
    abandonedShipDeck,
    abandonedShipHiddenFloor,
} from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ABANDONED_SHIP: Location = {
    name: 'Abandoned Ship',
    subareas: [
        {
            name: 'Deck',
            map: abandonedShipDeck,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: '1F',
                    width: 32,
                    x: 37.5,
                    y: 44.64,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: '1F',
                    width: 32,
                    x: 58.7,
                    y: 44.64,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: "Captain's Office",
                    width: 32,
                    x: 54.35,
                    y: 25.6,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 108',
                    width: 368,
                    x: 50,
                    y: 102.98,
                },
            ],
        },
        {
            name: '1F',
            map: abandonedShip1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'revive', x: 16.67, y: 57.63 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'harbor-mail',
                    x: 50,
                    y: 61.02,
                },
            ],
            battles: [
                {
                    battleKey: 'beauty-thalia',
                    x: 72.22,
                    y: 80.83,
                },
                {
                    battleKey: 'youngster-demetrius',
                    x: 72.22,
                    y: 97.78,
                },
                {
                    battleKey: 'tuber-m-charlie',
                    x: 37.04,
                    y: 35.06,
                },
                {
                    battleKey: 'ruin-maniac-garrison',
                    x: 12.96,
                    y: 50.32,
                },
                {
                    battleKey: 'tuber-f-jani',
                    x: 27.78,
                    y: 50.32,
                },
                {
                    battleKey: 'young-couple-kira-and-dan',
                    x: 25.93,
                    y: 87.61,
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'B1F',
                    width: 32,
                    x: 38.19,
                    y: 8.47,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'B1F',
                    width: 32,
                    x: 78.94,
                    y: 8.47,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'Deck',
                    width: 32,
                    x: 20.37,
                    y: 38.98,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'Deck',
                    width: 32,
                    x: 50.0,
                    y: 38.98,
                },
            ],
        },
        {
            name: 'B1F',
            map: abandonedShipB1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'dive-ball', x: 50, y: 51.85 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'ice-beam',
                    x: 83.33,
                    y: 55.56,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 24.07,
                    y: 98.15,
                },
            ],
            encountersKey: 'abandoned-ship',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'sailor-duncan',
                    x: 61.11,
                    y: 23.5,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: '1F',
                    width: 32,
                    x: 30.79,
                    y: 7.87,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: '1F',
                    width: 32,
                    x: 60.42,
                    y: 7.87,
                },
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'Hidden Floor',
                    width: 48,
                    x: 50.0,
                    y: 96.3,
                },
            ],
        },
        {
            name: 'Hidden Floor',
            map: abandonedShipHiddenFloor,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'luxury-ball',
                    x: 94.32,
                    y: 60.38,
                },
                { count: 1, hidden: false, slug: 'scanner', x: 37.5, y: 83.02 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rain-dance',
                    x: 12.5,
                    y: 86.79,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'water-stone',
                    x: 71.59,
                    y: 86.79,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'room-1-key',
                    x: 96.59,
                    y: 83.02,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'room-2-key',
                    x: 46.59,
                    y: 64.15,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'room-4-key',
                    x: 3.41,
                    y: 90.57,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'room-6-key',
                    x: 3.41,
                    y: 52.83,
                },
            ],
            encountersKey: 'abandoned-ship',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Juan' },
                { method: EncounterMethod.OldRod, split: 'Juan' },
                { method: EncounterMethod.SuperRod, split: 'Juan' },
                { method: EncounterMethod.Surf, split: 'Juan' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'B1F',
                    width: 32,
                    x: 37.5,
                    y: 37.74,
                },
            ],
        },
        {
            name: "Captain's Office",
            map: abandonedShipCaptainsOffice,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'storage-key',
                    x: 5.56,
                    y: 92.86,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Abandoned Ship',
                    subarea: 'Deck',
                    width: 32,
                    x: 88.89,
                    y: 92.86,
                },
            ],
        },
    ],
};

export default ABANDONED_SHIP;
