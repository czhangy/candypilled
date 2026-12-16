import { valorLakefront } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    items: [
        { count: 1, hidden: false, slug: 'sharp-beak', x: 63.28, y: 74.22 },
        { count: 99, hidden: false, slug: 'energy-ball', x: 71.09, y: 19.53 },
        { count: 1, hidden: false, slug: 'iron', x: 63.28, y: 69.53 },
        { count: 1, hidden: true, slug: 'sun-stone', x: 75.78, y: 91.41 },
        { count: 1, hidden: true, slug: 'pp-up', x: 91.41, y: 58.59 },
        { count: 1, hidden: true, slug: 'big-mushroom', x: 69.53, y: 14.84 },
        { count: 1, hidden: false, slug: 'white-flute', x: 67.97, y: 71.09 },
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            count: 1,
            slug: 'secret-potion',
        },
    ],
    encountersKey: 'sinnoh-valor-lakefront',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Wake' },
        { method: EncounterMethod.PokeRadar, split: 'Wake' },
    ],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 80.52,
            y: 51.66,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Lake Valor',
            subarea: 'Pre-Giratina',
            width: 32,
            x: 70.12,
            y: 39.06,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 512,
            x: 75,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 213',
            width: 1024,
            x: 50,
            y: 100.98,
        },
        {
            height: 32,
            location: 'Restaurant',
            width: 32,
            x: 54,
            y: 86.52,
        },
    ],
};

export default VALOR_LAKEFRONT;
