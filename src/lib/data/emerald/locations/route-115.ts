import { route115North, route115South } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_115: Location = {
    name: 'Route 115',
    subareas: [
        {
            name: 'South',
            map: route115South,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 3,
                    hidden: false,
                    slug: 'bluk-berry',
                    x: 78.75,
                    y: 67.71,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'bluk-berry',
                    x: 78.75,
                    y: 69.79,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-potion',
                    x: 51.25,
                    y: 59.38,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'great-ball',
                    x: 78.75,
                    y: 51.04,
                },
                { count: 1, hidden: false, slug: 'pp-up', x: 66.25, y: 73.96 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 38.75,
                    y: 36.46,
                },
            ],
            encountersKey: 'hoenn-route-115',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Brawly' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'black-belt-nob',
                    x: 68.67,
                    y: 44.43,
                },
                {
                    battleKey: 'battle-girl-cyndy',
                    x: 38.75,
                    y: 38.22,
                },
                {
                    battleKey: 'collector-hector',
                    x: 61.25,
                    y: 63.22,
                },
                {
                    battleKey: 'psychic-f-marlene',
                    x: 71.25,
                    y: 63.22,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F',
                    width: 32,
                    x: 68.75,
                    y: 11.09,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 115',
                    subarea: 'North',
                    width: 640,
                    x: 50,
                    y: -1.3,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Rustboro City',
                    width: 640,
                    x: 50,
                    y: 101.3,
                },
            ],
        },
        {
            name: 'North',
            map: route115North,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 2,
                    hidden: false,
                    slug: 'kelpsy-berry',
                    x: 31.25,
                    y: 13.75,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'kelpsy-berry',
                    x: 33.75,
                    y: 13.75,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'kelpsy-berry',
                    x: 36.25,
                    y: 13.75,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'focus-punch',
                    x: 46.25,
                    y: 18.75,
                },
                { count: 1, hidden: false, slug: 'iron', x: 58.75, y: 73.75 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'heal-powder',
                    x: 31.25,
                    y: 36.25,
                },
            ],
            encountersKey: 'hoenn-route-115',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'expert-m-timothy',
                    x: 13.75,
                    y: 38.36,
                },
                {
                    battleKey: 'triathlete-runner-f-kyra',
                    x: 26.25,
                    y: 38.36,
                },
                {
                    battleKey: 'black-belt-koichi',
                    x: 48.75,
                    y: 38.36,
                },
                {
                    battleKey: 'ninja-boy-jaiden',
                    x: 28.75,
                    y: 30.86,
                },
                {
                    battleKey: 'psychic-f-alix',
                    customWidth: 102,
                    x: 32.5,
                    y: 18.36,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 115',
                    subarea: 'South',
                    width: 640,
                    x: 50,
                    y: 101.56,
                },
            ],
        },
    ],
};

export default ROUTE_115;
