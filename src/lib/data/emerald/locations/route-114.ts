import { route114 } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_114: Location = {
    name: 'Route 114',
    map: route114,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 2, hidden: false, slug: 'persim-berry', x: 78.75, y: 54.37 },
        { count: 2, hidden: false, slug: 'persim-berry', x: 78.75, y: 55.62 },
        { count: 2, hidden: false, slug: 'persim-berry', x: 78.75, y: 56.88 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 18.75, y: 8.12 },
        { count: 1, hidden: false, slug: 'protein', x: 28.75, y: 46.88 },
        { count: 1, hidden: false, slug: 'energy-powder', x: 78.75, y: 24.38 },
        { count: 1, hidden: true, slug: 'carbos', x: 51.25, y: 71.88 },
        { count: 1, hidden: true, slug: 'revive', x: 18.75, y: 38.12 },
        { count: 1, npc: true, slug: 'roar', x: 48.75, y: 14.18 },
        { count: 1, hidden: false, slug: 'dig', x: 73.75, y: 6.88 },
    ],
    encountersKey: 'hoenn-route-114',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Flannery' },
        { method: EncounterMethod.OldRod, split: 'Flannery' },
        { method: EncounterMethod.RockSmash, split: 'Flannery' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'fisherman-nolan',
            x: 63.75,
            y: 7.93,
        },
        {
            battleKey: 'fisherman-kai',
            customHeight: 89,
            x: 71.25,
            y: 22.93,
        },
        {
            battleKey: 'fisherman-claude',
            x: 48.75,
            y: 32.93,
        },
        {
            battleKey: 'picnicker-nancy',
            x: 48.75,
            y: 44.18,
        },
        {
            battleKey: 'sr-and-jr-tyra-and-ivy',
            x: 60.0,
            y: 55.43,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
        {
            battleKey: 'camper-shane',
            x: 56.25,
            y: 62.93,
        },
        {
            battleKey: 'pokemaniac-steve',
            x: 51.25,
            y: 70.43,
        },
        {
            battleKey: 'kindler-bernie',
            x: 76.25,
            y: 72.93,
        },
        {
            battleKey: 'hiker-lucas',
            x: 76.25,
            y: 90.43,
        },
        {
            battleKey: 'picnicker-angelina',
            x: 66.25,
            y: 90.43,
        },
        {
            battleKey: 'hiker-lenny',
            x: 38.75,
            y: 81.68,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 1280,
            location: 'Fallarbor Town',
            width: 20,
            x: 101.56,
            y: 50,
        },
        {
            height: 32,
            location: 'Meteor Falls',
            subarea: '1F',
            width: 32,
            x: 21.25,
            y: 79.38,
        },
    ],
};

export default ROUTE_114;
