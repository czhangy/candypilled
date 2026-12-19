import {
    petalburgWoodsRuby,
    petalburgWoodsSapphire,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PETALBURG_WOODS: Location = {
    name: 'Petalburg Woods',
    map: { Ruby: petalburgWoodsRuby, Sapphire: petalburgWoodsSapphire },
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'great-ball', x: 94.79, y: 17.05 },
        { count: 1, hidden: false, slug: 'x-attack', x: 73.96, y: 46.59 },
        { count: 1, hidden: false, slug: 'ether', x: 9.38, y: 19.32 },
        { count: 1, hidden: false, slug: 'paralyze-heal', x: 9.38, y: 60.23 },
        { count: 1, hidden: true, slug: 'potion', x: 82.29, y: 80.68 },
        { count: 1, hidden: true, slug: 'tiny-mushroom', x: 55.21, y: 14.77 },
        { count: 1, hidden: true, slug: 'tiny-mushroom', x: 84.38, y: 67.05 },
        { count: 1, hidden: true, slug: 'poke-ball', x: 9.38, y: 44.32 },
        { count: 1, npc: true, slug: 'miracle-seed', x: 69.79, y: 12.14 },
        {
            battleKey: 'team-magma-grunt-m-petalburg-woods',
            count: 1,
            game: 'Ruby',
            slug: 'great-ball',
        },
        {
            battleKey: 'team-aqua-grunt-m-petalburg-woods',
            count: 1,
            game: 'Sapphire',
            slug: 'great-ball',
        },
    ],
    encountersKey: 'petalburg-woods',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Roxanne' }],
    battles: [
        {
            battleKey: 'bug-catcher-lyle',
            x: 15.62,
            y: 73.51,
        },
        {
            battleKey: 'team-magma-grunt-m-petalburg-woods',
            game: 'Ruby',
            x: 55.21,
            y: 46.2,
        },
        {
            battleKey: 'team-aqua-grunt-m-petalburg-woods',
            game: 'Sapphire',
            x: 55.21,
            y: 46.2,
        },
        {
            battleKey: 'bug-catcher-james',
            x: 9.38,
            y: 32.6,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 104',
            subarea: 'North',
            width: 768,
            x: 50,
            y: -1.42,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 104',
            subarea: 'South',
            width: 768,
            x: 50,
            y: 101.42,
        },
    ],
};

export default PETALBURG_WOODS;
