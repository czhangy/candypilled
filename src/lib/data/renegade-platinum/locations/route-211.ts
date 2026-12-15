import { route211East, route211West } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_211: Location = {
    name: 'Route 211',
    subareas: [
        {
            name: 'West',
            map: route211West,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 99, hidden: false, slug: 'taunt', x: 51.56, y: 73.44 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 10.94,
                    y: 29.69,
                },
            ],
            encountersKey: 'sinnoh-route-211-west',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'ninja-boy-zach',
                    x: 29.79,
                    y: 40.82,
                },
                {
                    battleKey: 'hiker-louis',
                    x: 79.79,
                    y: 53.32,
                },
                {
                    battleKey: 'bird-keeper-alexandra',
                    x: 48.54,
                    y: 34.57,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 512,
                    location: 'Eterna City',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Mt. Coronet',
                    subarea: '1F (211)',
                    width: 32,
                    x: 92.97,
                    y: 63.87,
                },
            ],
        },
        {
            name: 'East',
            map: route211East,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'red-flute',
                    x: 48.44,
                    y: 7.81,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'fire-stone',
                    x: 54.69,
                    y: 73.44,
                },
                { count: 1, hidden: true, slug: 'calcium', x: 48.44, y: 7.81 },
                { count: 99, npc: true, slug: 'psych-up', x: 45.41, y: 53.32 },
                {
                    count: 5,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 60.94,
                    y: 39.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'aspear-berry',
                    x: 64.06,
                    y: 39.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'iapapa-berry',
                    x: 67.19,
                    y: 39.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'grepa-berry',
                    x: 70.31,
                    y: 39.06,
                },
            ],
            encountersKey: 'sinnoh-route-211-east',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'bird-keeper-katherine',
                    x: 29.79,
                    y: 40.82,
                },
                {
                    battleKey: 'ruin-maniac-harry',
                    x: 42.29,
                    y: 40.82,
                },
                {
                    battleKey: 'ninja-boy-nick',
                    x: 51.66,
                    y: 28.32,
                },
                {
                    battleKey: 'black-belt-sean',
                    x: 39.16,
                    y: 87.7,
                },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 512,
                    location: 'Celestic Town',
                    subarea: 'Town',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Mt. Coronet',
                    subarea: '1F (211)',
                    width: 32,
                    x: 7.23,
                    y: 48.24,
                },
            ],
        },
    ],
};

export default ROUTE_211;
