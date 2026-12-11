import { valorLakefront } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    items: [
        { count: 1, hidden: false, slug: 'dream-eater', x: 63.28, y: 49.48 },
        { count: 1, hidden: false, slug: 'ultra-ball', x: 71.09, y: 13.02 },
        { count: 1, hidden: false, slug: 'iron', x: 63.28, y: 46.35 },
        { count: 1, hidden: true, slug: 'sun-stone', x: 75.78, y: 60.94 },
        { count: 1, hidden: true, slug: 'pp-up', x: 91.41, y: 39.06 },
        { count: 1, hidden: true, slug: 'big-mushroom', x: 69.53, y: 9.9 },
        { count: 1, npc: true, slug: 'secret-potion', x: 80.52, y: 25.07 },
        { count: 1, hidden: false, slug: 'white-flute', x: 67.97, y: 47.4 },
    ],
    encountersKey: 'valor-lakefront',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Wake' }],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 80.49,
            y: 34.4,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1536,
            location: 'Lake Valor',
            subarea: 'Pre-Giratina',
            width: 20,
            x: -0.98,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 1536,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 100.98,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 1024,
            x: 50.0,
            y: -0.65,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 213',
            width: 1024,
            x: 50.0,
            y: 100.65,
        },
        {
            height: 32,
            location: 'Restaurant',
            width: 32,
            x: 54.0,
            y: 57.68,
        },
    ],
};

export default VALOR_LAKEFRONT;
