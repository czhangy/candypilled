import {
    route222,
    route222PikachuFanClub,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_222: Location = {
    name: 'Route 222',
    subareas: [
        {
            name: 'Main',
            map: route222,
            mapAnchor: MapAnchor.Left,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-restore',
                    x: 51.56,
                    y: 42.19,
                },
                { count: 1, hidden: false, slug: 'carbos', x: 83.85, y: 48.44 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'quick-ball',
                    x: 76.56,
                    y: 70.31,
                },
                { count: 1, hidden: false, slug: 'pp-up', x: 65.1, y: 45.31 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'full-restore',
                    x: 73.44,
                    y: 76.56,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'tiny-mushroom',
                    x: 80.73,
                    y: 76.56,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'ultra-ball',
                    x: 49.48,
                    y: 20.31,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-mushroom',
                    x: 86.98,
                    y: 67.19,
                },
                { count: 1, hidden: true, slug: 'pearl', x: 30.73, y: 64.06 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 45.31,
                    y: 70.31,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 63.02,
                    y: 67.19,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'wiki-berry',
                    x: 25.52,
                    y: 14.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'mago-berry',
                    x: 26.56,
                    y: 14.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'aguav-berry',
                    x: 27.6,
                    y: 14.06,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'qualot-berry',
                    x: 28.65,
                    y: 14.06,
                },
                { count: 99, npc: true, slug: 'fling', x: 54.72, y: 40.82 },
            ],
            encountersKey: 'route-222',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Volkner' },
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
                { method: EncounterMethod.SuperRod, split: 'Volkner' },
                { method: EncounterMethod.PokeRadar, split: 'Volkner' },
                { method: EncounterMethod.HoneyTree, split: 'Volkner' },
            ],
            battles: [
                {
                    battleKey: 'rich-boy-trey',
                    x: 16.18,
                    y: 43.95,
                },
                {
                    battleKey: 'beauty-nicola',
                    x: 37.01,
                    y: 28.32,
                },
                {
                    battleKey: 'policeman-thomas',
                    x: 60.97,
                    y: 31.45,
                },
                {
                    battleKey: 'fisherman-alec',
                    x: 26.6,
                    y: 65.82,
                },
                {
                    battleKey: 'fisherman-george',
                    x: 34.93,
                    y: 65.82,
                },
                {
                    battleKey: 'fisherman-brett',
                    x: 48.47,
                    y: 68.95,
                },
                {
                    battleKey: 'fisherman-cole',
                    x: 68.26,
                    y: 72.07,
                },
                {
                    battleKey: 'tuber-f-holly',
                    x: 53.68,
                    y: 63.14,
                },
                {
                    battleKey: 'sailor-marc',
                    x: 75.55,
                    y: 40.82,
                },
                {
                    battleKey: 'tuber-m-conner',
                    x: 79.72,
                    y: 41.27,
                },
                {
                    battleKey: 'sailor-luther',
                    x: 81.8,
                    y: 53.32,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 512,
                    location: 'Valor Lakefront',
                    width: 20,
                    x: -0.65,
                    y: 50.0,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Sunyshore City',
                    width: 20,
                    x: 100.65,
                    y: 50.0,
                },
                {
                    height: 32,
                    location: 'Route 222',
                    subarea: 'Pikachu Fan Club',
                    width: 32,
                    x: 61.98,
                    y: 51.17,
                },
            ],
        },
        {
            name: 'Pikachu Fan Club',
            map: route222PikachuFanClub,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'poke-kid-janet',
                    x: 38.37,
                    y: 8.8,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 222',
                    subarea: 'Main',
                    width: 32,
                    x: 38.89,
                    y: 91.59,
                },
            ],
        },
    ],
};

export default ROUTE_222;
