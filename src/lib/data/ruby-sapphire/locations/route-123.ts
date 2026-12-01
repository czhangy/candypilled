import { route123East, route123West } from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_123: Location = {
    name: 'Route 123',
    subareas: [
        {
            name: 'West',
            map: route123West,
            mapAnchor: MapAnchor.Left,
            battles: [
                {
                    battleKey: 'aroma-lady-violet',
                    x: 37.71,
                    y: 46.72,
                },
                {
                    battleKey: 'twins-miu-and-yuki',
                    x: 86.71,
                    y: 67.02,
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 320,
                    location: 'Route 118',
                    subarea: 'East',
                    width: 20,
                    x: -1.43,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 320,
                    location: 'Route 123',
                    subarea: 'East',
                    width: 20,
                    x: 101.43,
                    y: 50,
                },
            ],
        },
        {
            name: 'East',
            map: route123East,
            mapAnchor: MapAnchor.Right,
            encountersKey: 'hoenn-route-123',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'psychic-m-cameron',
                    x: 98.66,
                    y: 61.72,
                },
                {
                    battleKey: 'hex-maniac-kindra',
                    x: 53.07,
                    y: 71.72,
                },
                {
                    battleKey: 'cooltrainer-f-wendy',
                    x: 37.88,
                    y: 61.72,
                },
                {
                    battleKey: 'cooltrainer-m-clyde',
                    x: 27.15,
                    y: 36.72,
                },
                {
                    battleKey: 'psychic-f-jacki',
                    x: 20,
                    y: 81.72,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 122',
                    width: 1790,
                    x: 50,
                    y: -3.12,
                },
                {
                    direction: 'left',
                    height: 320,
                    location: 'Route 123',
                    subarea: 'West',
                    width: 20,
                    x: -0.56,
                    y: 50,
                },
            ],
        },
    ],
};

export default ROUTE_123;
