import { floaromaMeadow } from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOAROMA_MEADOW: Location = {
    name: 'Floaroma Meadow',
    map: floaromaMeadow,
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 1, hidden: false, slug: 'white-herb', x: 22.66, y: 24.22 },
        { count: 1, hidden: false, slug: 'leaf-stone', x: 72.66, y: 44.53 },
        { count: 1, hidden: false, slug: 'ultra-ball', x: 32.03, y: 42.97 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 17.97, y: 55.47 },
        { count: 1, hidden: true, slug: 'honey', x: 61.72, y: 60.16 },
        { count: 1, hidden: true, slug: 'honey', x: 52.34, y: 28.91 },
        { count: 1, hidden: true, slug: 'honey', x: 21.09, y: 57.03 },
        { count: 1, hidden: true, slug: 'max-revive', x: 46.09, y: 47.66 },
        { count: 1, hidden: true, slug: 'pp-up', x: 61.72, y: 36.72 },
        { count: 1, hidden: true, slug: 'honey', x: 75.78, y: 38.28 },
        { count: 1, hidden: true, slug: 'honey', x: 39.84, y: 36.72 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 82.03, y: 49.22 },
        { count: 1, hidden: true, slug: 'revive', x: 27.34, y: 28.91 },
        { count: 1, hidden: true, slug: 'full-heal', x: 30.47, y: 55.47 },
        { count: 1, hidden: true, slug: 'honey', x: 33.59, y: 22.66 },
        { count: 10, npc: true, slug: 'honey', x: 19.58, y: 71.97 },
        {
            battleKey: 'galactic-grunt-and-galactic-grunt-floaroma-meadow',
            count: 1,
            slug: 'works-key',
        },
    ],
    shops: [
        {
            currency: 'money',
            items: [{ cost: 100, slug: 'honey' }],
            name: 'Honey Man',
        },
    ],
    encountersKey: 'floaroma-meadow',
    methodSplits: [{ method: EncounterMethod.HoneyTree, split: 'Gardenia' }],
    battles: [
        {
            battleKey: 'galactic-grunt-and-galactic-grunt-floaroma-meadow',
            customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
            x: 20.36,
            y: 73.54,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Fuego Ironworks',
            subarea: 'Exterior',
            width: 1024,
            x: 50,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Floaroma Town',
            subarea: 'Town',
            width: 1024,
            x: 50,
            y: 100.98,
        },
    ],
};

export default FLOAROMA_MEADOW;
