import { valorLakefront } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    items: [
        { count: 1, hidden: false, slug: 'dream-eater', x: 63.28, y: 49.48 },
        { count: 1, hidden: false, slug: 'paralyze-heal', x: 74.22, y: 34.9 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 75.78, y: 60.94 },
        { count: 1, hidden: true, slug: 'full-restore', x: 91.41, y: 39.06 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 32.03, y: 68.23 },
        { count: 1, hidden: true, slug: 'max-ether', x: 69.53, y: 9.9 },
        { count: 1, npc: true, slug: 'secret-potion', x: 80.52, y: 25.07 },
        { count: 1, hidden: false, slug: 'lava-cookie', x: 67.97, y: 47.4 },
    ],
    encountersKey: 'valor-lakefront',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Maylene' }],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 80.52,
            y: 34.44,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1536,
            location: 'Lake Valor',
            subarea: 'Pre-Spear Pillar',
            width: 20,
            x: -0.98,
            y: 50,
        },
        { height: 32, location: 'Restaurant', width: 48, x: 54, y: 57.55 },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 1024,
            x: 50,
            y: -0.65,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 213',
            width: 1024,
            x: 50,
            y: 100.65,
        },
        {
            direction: 'right',
            height: 1536,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 100.98,
            y: 50,
        },
    ],
};

export default VALOR_LAKEFRONT;
