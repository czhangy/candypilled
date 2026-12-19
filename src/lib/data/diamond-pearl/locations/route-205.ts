import { route205North, route205South } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_205_METHOD_SPLITS = [
    { method: EncounterMethod.Grass, split: 'Gardenia' },
    { method: EncounterMethod.OldRod, split: 'Gardenia' },
    { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
    { method: EncounterMethod.GoodRod, split: 'Maylene' },
    { method: EncounterMethod.Surf, split: 'Byron' },
];

const ROUTE_205: Location = {
    name: 'Route 205',
    subareas: [
        {
            name: 'South',
            map: route205South,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'poke-ball',
                    x: 39.06,
                    y: 44.27,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-attack',
                    x: 67.19,
                    y: 67.19,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-potion',
                    x: 85.94,
                    y: 33.85,
                },
                { count: 1, hidden: false, slug: 'repel', x: 35.94, y: 28.65 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'antidote',
                    x: 64.06,
                    y: 53.65,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'chesto-berry',
                    x: 32.81,
                    y: 85.94,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 35.94,
                    y: 85.94,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 60.94,
                    y: 40.1,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 64.06,
                    y: 40.1,
                },
            ],
            encountersKey: 'sinnoh-route-205-south-towards-floaroma-town',
            methodSplits: ROUTE_205_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'camper-jacob',
                    x: 73.54,
                    y: 72.98,
                },
                {
                    battleKey: 'hiker-daniel',
                    x: 57.91,
                    y: 63.61,
                },
                {
                    battleKey: 'aroma-lady-elizabeth',
                    x: 73.54,
                    y: 59.44,
                },
                {
                    battleKey: 'camper-zackary',
                    x: 45.41,
                    y: 51.11,
                },
                {
                    battleKey: 'picnicker-siena',
                    x: 73.54,
                    y: 44.86,
                },
                {
                    battleKey: 'hiker-nicholas',
                    x: 51.66,
                    y: 35.48,
                },
                {
                    battleKey: 'battle-girl-kelsey',
                    x: 48.54,
                    y: 22.98,
                },
                {
                    battleKey: 'picnicker-karina',
                    x: 51.66,
                    y: 19.86,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Eterna Forest',
                    subarea: 'Exterior',
                    width: 512,
                    x: 50,
                    y: -0.65,
                },
                {
                    height: 32,
                    location: 'Eterna Forest',
                    subarea: 'Interior',
                    width: 48,
                    x: 46.88,
                    y: 4.3,
                },
                {
                    direction: 'left',
                    height: 96,
                    location: 'Fuego Ironworks',
                    subarea: 'Exterior',
                    width: 20,
                    x: -1.95,
                    y: 12.5,
                },
                {
                    direction: 'left',
                    height: 128,
                    location: 'Floaroma Town',
                    width: 20,
                    x: -1.95,
                    y: 87.5,
                },
                {
                    direction: 'right',
                    height: 1536,
                    location: 'Valley Windworks',
                    subarea: 'Exterior',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
            ],
        },
        {
            name: 'North',
            map: route205North,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'potion', x: 57.81, y: 92.19 },
                { count: 1, hidden: true, slug: 'honey', x: 92.19, y: 26.56 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'cheri-berry',
                    x: 67.19,
                    y: 23.44,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 70.31,
                    y: 23.44,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 73.44,
                    y: 23.44,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 76.56,
                    y: 23.44,
                },
            ],
            encountersKey: 'sinnoh-route-205-east-towards-eterna-city',
            methodSplits: ROUTE_205_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'fisherman-joseph',
                    x: 45.41,
                    y: 62.7,
                },
                {
                    battleKey: 'fisherman-andrew',
                    x: 57.91,
                    y: 59.57,
                },
                {
                    battleKey: 'fisherman-zachary',
                    x: 67.29,
                    y: 72.07,
                },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 512,
                    location: 'Eterna City',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
                {
                    height: 48,
                    location: 'Eterna Forest',
                    subarea: 'Interior',
                    width: 32,
                    x: 10.94,
                    y: 40.63,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Eterna Forest',
                    subarea: 'Exterior',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
            ],
        },
    ],
};

export default ROUTE_205;
