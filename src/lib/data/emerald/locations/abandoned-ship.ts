import {
    abandonedShip1f,
    abandonedShipB1f,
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
    ],
};

export default ABANDONED_SHIP;
