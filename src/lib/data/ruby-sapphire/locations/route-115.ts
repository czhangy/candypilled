import { route115North, route115South } from '@/lib/data/ruby-sapphire/maps';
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
                    y: 67.37,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'bluk-berry',
                    x: 78.75,
                    y: 69.47,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-potion',
                    x: 51.25,
                    y: 58.95,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'great-ball',
                    x: 78.75,
                    y: 50.53,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 38.75,
                    y: 35.79,
                },
            ],
            encountersKey: 'hoenn-route-115-south',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Flannery' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'black-belt-nob',
                    x: 68.75,
                    y: 43.88,
                },
                {
                    battleKey: 'battle-girl-cyndy',
                    x: 38.75,
                    y: 37.57,
                },
                {
                    battleKey: 'collector-hector-ruby',
                    game: 'Ruby',
                    x: 63.75,
                    y: 60.72,
                },
                {
                    battleKey: 'collector-hector-sapphire',
                    game: 'Sapphire',
                    x: 63.75,
                    y: 60.72,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 115',
                    subarea: 'North',
                    width: 640,
                    x: 50,
                    y: -1.32,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Rustboro City',
                    width: 640,
                    x: 50,
                    y: 101.32,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F',
                    width: 32,
                    x: 68.75,
                    y: 10.53,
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
                    x: 28.75,
                    y: 13.75,
                },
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
                    count: 1,
                    hidden: false,
                    slug: 'focus-punch',
                    x: 48.75,
                    y: 13.75,
                },
                { count: 1, hidden: false, slug: 'iron', x: 58.75, y: 73.75 },
            ],
            encountersKey: 'hoenn-route-115',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'expert-m-timothy',
                    x: 13.75,
                    y: 38.36,
                },
                {
                    battleKey: 'black-belt-koichi',
                    x: 43.75,
                    y: 43.36,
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
