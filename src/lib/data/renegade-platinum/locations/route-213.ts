import { route213 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_213: Location = {
    name: 'Route 213',
    map: route213,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 99, hidden: false, slug: 'torment', x: 39.06, y: 49.22 },
        { count: 1, hidden: false, slug: 'yellow-shard', x: 63.02, y: 28.91 },
        { count: 1, hidden: false, slug: 'max-revive', x: 48.44, y: 80.47 },
        { count: 1, hidden: false, slug: 'water-stone', x: 90.1, y: 58.59 },
        { count: 99, hidden: false, slug: 'roar', x: 11.98, y: 38.28 },
        { count: 1, hidden: false, slug: 'pp-up', x: 52.6, y: 17.97 },
        { count: 1, hidden: false, slug: 'protein', x: 80.73, y: 21.09 },
        { count: 1, hidden: true, slug: 'hp-up', x: 53.65, y: 30.47 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 85.94, y: 88.28 },
        { count: 1, hidden: true, slug: 'pearl', x: 28.65, y: 64.84 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 10.94, y: 39.84 },
        { count: 1, hidden: true, slug: 'pearl', x: 40.1, y: 53.91 },
        { count: 1, hidden: true, slug: 'pearl', x: 65.1, y: 47.66 },
        { count: 1, hidden: true, slug: 'max-revive', x: 54.69, y: 2.34 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 77.6, y: 49.22 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 45.31, y: 88.28 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 21.35, y: 67.97 },
        { count: 1, hidden: true, slug: 'suite-key', x: 68.23, y: 19.53 },
        { count: 1, hidden: true, slug: 'pearl', x: 75.52, y: 41.41 },
        { count: 5, hidden: false, slug: 'aguav-berry', x: 17.19, y: 13.28 },
        { count: 5, hidden: false, slug: 'rawst-berry', x: 18.23, y: 13.28 },
        { count: 5, hidden: false, slug: 'rawst-berry', x: 19.27, y: 13.28 },
        { count: 5, hidden: false, slug: 'iapapa-berry', x: 20.31, y: 13.28 },
        { count: 99, hidden: false, slug: 'trick-room', x: 64.06, y: 8.59 },
        { count: 1, hidden: true, slug: 'max-revive', x: 75.52, y: 8.59 },
    ],
    encountersKey: 'sinnoh-route-213',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Wake' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Wake' },
        { method: EncounterMethod.GoodRod, split: 'Wake' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
        { method: EncounterMethod.PokeRadar, split: 'Wake' },
        { method: EncounterMethod.HoneyTree, split: 'Wake' },
    ],
    battles: [
        {
            battleKey: 'tuber-f-chelsea',
            x: 67.22,
            y: 42.51,
        },
        {
            battleKey: 'tuber-m-jared',
            x: 66.18,
            y: 50.32,
        },
        {
            battleKey: 'fisherman-kenneth',
            x: 26.6,
            y: 70.41,
        },
        {
            battleKey: 'beauty-cyndy',
            x: 29.72,
            y: 42.29,
        },
        {
            battleKey: 'swimmer-f-haley',
            x: 65.14,
            y: 80.01,
        },
        {
            battleKey: 'swimmer-m-sheltin',
            x: 53.68,
            y: 90.95,
        },
        {
            battleKey: 'sailor-paul',
            x: 80.76,
            y: 84.47,
        },
        {
            battleKey: 'swimmer-f-mary',
            x: 94.3,
            y: 65.95,
        },
        {
            battleKey: 'swimmer-m-evan',
            x: 89.1,
            y: 65.95,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Valor Lakefront',
            width: 1536,
            x: 50,
            y: -0.98,
        },
        {
            height: 32,
            location: 'Footstep House',
            width: 32,
            x: 24.48,
            y: 53.91,
        },
        { height: 32, location: 'Grand Lake', width: 32, x: 69.27, y: 28.91 },
        {
            direction: 'left',
            height: 1024,
            location: 'Pastoria City',
            width: 20,
            x: -0.65,
            y: 50.0,
        },
    ],
};

export default ROUTE_213;
