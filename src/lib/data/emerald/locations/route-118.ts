import { route118East, route118West } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_118: Location = {
    name: 'Route 118',
    subareas: [
        {
            name: 'West',
            map: route118West,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 52.08,
                    y: 72.5,
                },
            ],
            encountersKey: 'hoenn-route-118',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.Grass, split: 'Brawly' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'youngster-deandre',
                    x: 31.25,
                    y: 36.72,
                },
                {
                    battleKey: 'aroma-lady-rose',
                    x: 31.25,
                    y: 61.72,
                },
                {
                    battleKey: 'fisherman-wade',
                    x: 60.42,
                    y: 71.72,
                },
                {
                    battleKey: 'guitarist-dalton',
                    x: 72.92,
                    y: 56.72,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 320,
                    location: 'Mauville City',
                    width: 20,
                    x: -2.6,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 320,
                    location: 'Route 118',
                    subarea: 'East',
                    width: 20,
                    x: 102.6,
                    y: 50,
                },
            ],
        },
        {
            name: 'East',
            map: route118East,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 2,
                    hidden: false,
                    slug: 'sitrus-berry',
                    x: 20.54,
                    y: 27.5,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'sitrus-berry',
                    x: 24.11,
                    y: 27.5,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'hyper-potion',
                    x: 81.25,
                    y: 37.5,
                },
                { count: 1, hidden: true, slug: 'iron', x: 13.39, y: 67.5 },
                { count: 1, npc: true, slug: 'good-rod', x: 8.04, y: 41.72 },
            ],
            encountersKey: 'hoenn-route-118',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'interviewers-gabby-and-ty',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 17.86,
                    y: 41.72,
                },
                {
                    battleKey: 'fisherman-barny',
                    x: 27.68,
                    y: 76.72,
                },
                {
                    battleKey: 'bird-keeper-chester',
                    x: 58.04,
                    y: 36.72,
                },
                {
                    battleKey: 'bird-keeper-perry',
                    x: 72.32,
                    y: 51.72,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 119',
                    subarea: 'Main',
                    width: 896,
                    x: 50,
                    y: -3.12,
                },
                {
                    direction: 'right',
                    height: 320,
                    location: 'Route 123',
                    subarea: 'West',
                    width: 20,
                    x: 101.12,
                    y: 50,
                },
                {
                    direction: 'left',
                    height: 320,
                    location: 'Route 118',
                    subarea: 'West',
                    width: 20,
                    x: -1.12,
                    y: 50,
                },
            ],
        },
    ],
};

export default ROUTE_118;
