import { floaromaMeadow } from '@/lib/data/diamond-pearl/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOAROMA_MEADOW: Location = {
    name: 'Floaroma Meadow',
    map: floaromaMeadow,
    mapAnchor: MapAnchor.BottomLeft,
    shops: [
        {
            currency: 'money',
            items: [{ cost: 100, slug: 'honey' }],
            name: 'Honey Man',
        },
    ],
    items: [
        { count: 1, hidden: false, slug: 'miracle-seed', x: 22.66, y: 24.22 },
        { count: 1, hidden: false, slug: 'leaf-stone', x: 72.66, y: 44.53 },
        { count: 1, hidden: true, slug: 'honey', x: 82.03, y: 49.22 },
        { count: 1, hidden: true, slug: 'honey', x: 32.03, y: 42.97 },
        { count: 1, hidden: true, slug: 'full-heal', x: 27.34, y: 28.91 },
        { count: 1, hidden: true, slug: 'revive', x: 69.53, y: 32.03 },
        { count: 1, hidden: true, slug: 'max-potion', x: 61.72, y: 36.72 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 17.97, y: 55.47 },
        { count: 1, hidden: true, slug: 'antidote', x: 44.53, y: 39.84 },
        { count: 1, hidden: true, slug: 'super-potion', x: 50.78, y: 58.59 },
        { count: 1, hidden: true, slug: 'paralyze-heal', x: 55.47, y: 50.78 },
        { count: 1, hidden: true, slug: 'potion', x: 57.03, y: 27.34 },
        { count: 1, hidden: true, slug: 'revive', x: 38.28, y: 47.66 },
        { count: 1, npc: true, slug: 'works-key', x: 19.58, y: 71.97 },
        { count: 1, npc: true, slug: 'honey', x: 19.58, y: 71.97 },
    ],
    encountersKey: 'floaroma-meadow',
    methodSplits: [{ method: EncounterMethod.HoneyTree, split: 'Gardenia' }],
    battles: [
        {
            battleKey: 'galactic-grunt-m-floaroma-meadow',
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
            width: 1024,
            x: 50,
            y: 100.98,
        },
    ],
};

export default FLOAROMA_MEADOW;
