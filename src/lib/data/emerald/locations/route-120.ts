import { route120 } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, FieldCondition, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_120: Location = {
    name: 'Route 120',
    map: route120,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 3, hidden: false, slug: 'wepear-berry', x: 11.25, y: 79.5 },
        { count: 3, hidden: false, slug: 'pinap-berry', x: 13.75, y: 79.5 },
        { count: 3, hidden: false, slug: 'nanab-berry', x: 16.25, y: 79.5 },
        { count: 3, hidden: false, slug: 'razz-berry', x: 18.75, y: 79.5 },
        { count: 2, hidden: false, slug: 'aspear-berry', x: 86.25, y: 24.5 },
        { count: 2, hidden: false, slug: 'aspear-berry', x: 88.75, y: 24.5 },
        { count: 2, hidden: false, slug: 'aspear-berry', x: 91.25, y: 24.5 },
        { count: 2, hidden: false, slug: 'pecha-berry', x: 23.75, y: 92.5 },
        { count: 2, hidden: false, slug: 'pecha-berry', x: 26.25, y: 92.5 },
        { count: 2, hidden: false, slug: 'pecha-berry', x: 28.75, y: 92.5 },
        { count: 1, hidden: false, slug: 'nugget', x: 51.25, y: 55.5 },
        { count: 1, hidden: false, slug: 'full-heal', x: 18.75, y: 89.5 },
        { count: 1, hidden: false, slug: 'nest-ball', x: 56.25, y: 13.5 },
        { count: 1, hidden: false, slug: 'hyper-potion', x: 58.75, y: 82.5 },
        { count: 1, hidden: false, slug: 'revive', x: 61.25, y: 33.5 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 23.75, y: 1.5 },
        { count: 1, hidden: true, slug: 'revive', x: 78.75, y: 11.5 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 1.25, y: 86.5 },
        { count: 1, hidden: true, slug: 'zinc', x: 61.25, y: 42.5 },
        { count: 1, npc: true, slug: 'devon-scope', x: 33.75, y: 15.34 },
    ],
    encountersKey: 'hoenn-route-120',
    methodSplits: [
        { method: EncounterMethod.DevonScope, split: 'Winona' },
        { method: EncounterMethod.Grass, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'parasol-lady-clarissa',
            x: 41.25,
            y: 6.34,
        },
        {
            battleKey: 'interviewers-gabby-and-ty-route-120',
            x: 92.5,
            y: 5.34,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
        {
            battleKey: 'bird-keeper-robert',
            x: 81.25,
            y: 14.34,
        },
        {
            battleKey: 'bird-keeper-colin',
            fieldCondition: FieldCondition.Rain,
            x: 13.75,
            y: 22.34,
        },
        {
            battleKey: 'cooltrainer-m-leonel',
            fieldCondition: FieldCondition.Rain,
            x: 36.25,
            y: 34.34,
        },
        {
            battleKey: 'parasol-lady-angelica',
            fieldCondition: FieldCondition.Rain,
            x: 46.25,
            y: 34.34,
        },
        {
            battleKey: 'ninja-boy-riley',
            fieldCondition: FieldCondition.Rain,
            x: 48.75,
            y: 28.34,
        },
        {
            battleKey: 'battle-girl-callie',
            fieldCondition: FieldCondition.Rain,
            x: 48.75,
            y: 32.34,
        },
        {
            battleKey: 'cooltrainer-f-jennifer',
            fieldCondition: FieldCondition.Rain,
            x: 78.75,
            y: 37.34,
        },
        {
            battleKey: 'pkmn-ranger-f-jenna',
            fieldCondition: FieldCondition.Rain,
            x: 91.25,
            y: 45.34,
        },
        {
            battleKey: 'pkmn-ranger-m-lorenzo',
            fieldCondition: FieldCondition.Rain,
            x: 68.75,
            y: 51.34,
        },
        {
            battleKey: 'bug-maniac-jeffrey',
            x: 48.75,
            y: 80.34,
        },
        {
            battleKey: 'ninja-boy-keigo',
            x: 26.25,
            y: 72.34,
        },
        {
            battleKey: 'ruin-maniac-chip',
            fieldCondition: FieldCondition.Rain,
            x: 23.75,
            y: 60.34,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1600,
            location: 'Fortree City',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            height: 32,
            location: 'Scorched Slab',
            width: 32,
            x: 48.75,
            y: 23.19,
        },
        { height: 32, location: 'Ancient Tomb', width: 32, x: 18.75, y: 55.31 },
        {
            direction: 'right',
            height: 1600,
            location: 'Route 121',
            width: 20,
            x: 101.56,
            y: 50,
        },
    ],
};

export default ROUTE_120;
