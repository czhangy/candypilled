import { route104North, route104South } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_104: Location = {
    name: 'Route 104',
    subareas: [
        {
            name: 'South',
            map: route104South,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'poke-ball',
                    x: 73.75,
                    y: 42.7,
                },
                { count: 1, hidden: true, slug: 'potion', x: 36.25, y: 47.03 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'antidote',
                    x: 41.25,
                    y: 83.78,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 41.25,
                    y: 66.49,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 56.25,
                    y: 16.76,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 61.25,
                    y: 16.76,
                },
            ],
            encountersKey: 'hoenn-route-104-area',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Grass, split: 'Roxanne' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'youngster-billy',
                    x: 46.25,
                    y: 72.6,
                },
                {
                    battleKey: 'fisherman-darian',
                    x: 38.75,
                    y: 55.31,
                },
                {
                    battleKey: 'lady-cindy',
                    x: 28.75,
                    y: 22.87,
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
            items: [
                { count: 1, hidden: false, slug: 'potion', x: 13.75, y: 25.19 },
                { count: 1, hidden: false, slug: 'pp-up', x: 98.75, y: 45.93 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-accuracy',
                    x: 93.75,
                    y: 66.67,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'super-potion',
                    x: 18.75,
                    y: 19.26,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'poke-ball',
                    x: 8.75,
                    y: 28.15,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'cheri-berry',
                    x: 86.25,
                    y: 19.26,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'leppa-berry',
                    x: 91.25,
                    y: 19.26,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 8.75,
                    y: 69.63,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'cheri-berry',
                    x: 8.75,
                    y: 75.56,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'wailmer-pail',
                    x: 13.75,
                    y: 54.81,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'chesto-berry',
                    x: 93.75,
                    y: 24.72,
                },
                { count: 1, npc: true, slug: 'white-herb', x: 21.25, y: 57.31 },
                {
                    count: 1,
                    npc: true,
                    slug: 'bullet-seed',
                    x: 13.75,
                    y: 78.06,
                },
            ],
            encountersKey: 'hoenn-route-104-area',
            methodSplits: [
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Grass, split: 'Roxanne' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'rich-boy-winston',
                    x: 53.75,
                    y: 75.19,
                },
                {
                    battleKey: 'lass-haley',
                    x: 78.75,
                    y: 72.22,
                },
                {
                    battleKey: 'twins-gina-and-mia',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 70,
                    y: 45.56,
                },
                {
                    battleKey: 'fisherman-ivan',
                    x: 73.75,
                    y: 24.82,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Rustboro City',
                    width: 640,
                    x: 50,
                    y: -1.85,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Petalburg Woods',
                    width: 640,
                    x: 50,
                    y: 101.85,
                },
            ],
        },
    ],
};

export default ROUTE_104;
