import { route10North, route10South } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_10: Location = {
    name: 'Route 10',
    subareas: [
        {
            name: 'North',
            encountersKey: 'route-10',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Lt. Surge' },
                { method: EncounterMethod.Surf, split: 'Sabrina' },
                { method: EncounterMethod.OldRod, split: 'Lt. Surge' },
                { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
                { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
            ],
            map: route10North,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-potion',
                    x: 43.75,
                    y: 36.11,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'cheri-berry',
                    x: 27.08,
                    y: 49.07,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'persim-berry',
                    x: 72.92,
                    y: 54.63,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-ether',
                    x: 52.08,
                    y: 75.0,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'everstone',
                    x: 56.25,
                    y: 37.96,
                },
            ],
            battles: [
                { battleKey: 'picnicker-heidi', x: 39.58, y: 50.46 },
                { battleKey: 'poke-maniac-mark', x: 56.25, y: 81.94 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 35.42,
                    y: 36.11,
                },
                {
                    height: 32,
                    location: 'Power Plant',
                    width: 32,
                    x: 31.25,
                    y: 75.23,
                },
                {
                    height: 32,
                    location: 'Power Plant',
                    width: 32,
                    x: 10.42,
                    y: 69.44,
                },
                {
                    direction: 'left',
                    height: 864,
                    location: 'Route 9',
                    width: 20,
                    x: -2.6,
                    y: 50.0,
                },
            ],
        },
        {
            name: 'South',
            map: route10South,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'nanab-berry',
                    x: 85.42,
                    y: 13.46,
                },
            ],
            battles: [
                { battleKey: 'picnicker-carol', x: 31.25, y: 24.04 },
                { battleKey: 'hiker-clark', x: 18.75, y: 31.73 },
                { battleKey: 'hiker-trent', x: 18.75, y: 54.81 },
                { battleKey: 'poke-maniac-herman', x: 64.58, y: 62.5 },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Lavender Town',
                    width: 384,
                    x: 50.0,
                    y: 102.4,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 35.42,
                    y: 13.46,
                },
            ],
        },
    ],
};

export default ROUTE_10;
