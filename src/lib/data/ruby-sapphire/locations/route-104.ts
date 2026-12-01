import { route104North, route104South } from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_104_METHOD_SPLITS = [
    { method: EncounterMethod.Grass, split: 'Roxanne' },
    { method: EncounterMethod.OldRod, split: 'Brawly' },
    { method: EncounterMethod.GoodRod, split: 'Winona' },
    { method: EncounterMethod.SuperRod, split: 'Winona' },
    { method: EncounterMethod.Surf, split: 'Winona' },
];

const ROUTE_104: Location = {
    name: 'Route 104',
    subareas: [
        {
            name: 'South',
            map: route104South,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'hoenn-route-104-area',
            methodSplits: ROUTE_104_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'youngster-billy',
                    x: 46.25,
                    y: 72.64,
                },
                {
                    battleKey: 'rich-boy-winston',
                    x: 28.75,
                    y: 22.91,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Petalburg Woods',
                    width: 32,
                    x: 27.5,
                    y: 10.27,
                },
                {
                    height: 32,
                    location: 'Petalburg Woods',
                    width: 32,
                    x: 82.5,
                    y: 18.92,
                },
                {
                    direction: 'right',
                    height: 740,
                    location: 'Petalburg City',
                    width: 20,
                    x: 101.56,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 105',
                    width: 640,
                    x: 50,
                    y: 101.35,
                },
                {
                    height: 32,
                    location: 'Dewford Town',
                    width: 32,
                    x: 31.25,
                    y: 38.38,
                },
            ],
        },
        {
            name: 'North',
            map: route104North,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'hoenn-route-104-area',
            methodSplits: ROUTE_104_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'lady-cindy',
                    x: 56.25,
                    y: 75.09,
                },
                {
                    battleKey: 'lass-haley',
                    x: 78.75,
                    y: 72.13,
                },
                {
                    battleKey: 'twins-gina-and-mia',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 70,
                    y: 45.6,
                },
                {
                    battleKey: 'fisherman-ivan',
                    x: 73.75,
                    y: 24.72,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Petalburg Woods',
                    width: 640,
                    x: 50,
                    y: 101.85,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Rustboro City',
                    width: 640,
                    x: 50,
                    y: -1.85,
                },
            ],
        },
    ],
};

export default ROUTE_104;
