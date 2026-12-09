import { route121 } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_121: Location = {
    name: 'Route 121',
    map: route121,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 2, hidden: false, slug: 'persim-berry', x: 18.12, y: 12.5 },
        { count: 2, hidden: false, slug: 'aspear-berry', x: 19.38, y: 12.5 },
        { count: 2, hidden: false, slug: 'rawst-berry', x: 20.62, y: 12.5 },
        { count: 2, hidden: false, slug: 'chesto-berry', x: 21.88, y: 12.5 },
        { count: 3, hidden: false, slug: 'nanab-berry', x: 81.88, y: 72.5 },
        { count: 3, hidden: false, slug: 'nanab-berry', x: 83.12, y: 72.5 },
        { count: 1, hidden: false, slug: 'carbos', x: 69.38, y: 52.5 },
        { count: 1, hidden: false, slug: 'revive', x: 75.62, y: 52.5 },
        { count: 1, hidden: false, slug: 'zinc', x: 48.12, y: 67.5 },
        { count: 1, hidden: true, slug: 'hp-up', x: 29.38, y: 52.5 },
        { count: 1, hidden: true, slug: 'nugget', x: 73.12, y: 17.5 },
        { count: 1, hidden: true, slug: 'full-heal', x: 90.62, y: 27.5 },
        { count: 1, hidden: true, slug: 'max-revive', x: 85.62, y: 42.5 },
    ],
    encountersKey: 'hoenn-route-121',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'bug-maniac-cale',
            x: 14.37,
            y: 31.72,
        },
        {
            battleKey: 'hex-maniac-tammy',
            x: 14.37,
            y: 56.72,
        },
        {
            battleKey: 'beauty-jessica',
            x: 28.12,
            y: 26.72,
        },
        {
            battleKey: 'sr-and-jr-kate-and-joy',
            x: 50.0,
            y: 46.72,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
        {
            battleKey: 'pkmn-breeder-f-pat',
            x: 74.38,
            y: 66.72,
        },
        {
            battleKey: 'pkmn-breeder-m-myles',
            x: 74.38,
            y: 41.72,
        },
        {
            battleKey: 'gentleman-walter',
            x: 69.38,
            y: 41.72,
        },
        {
            battleKey: 'pokefan-f-vanessa',
            x: 79.38,
            y: 26.72,
        },
        {
            battleKey: 'cooltrainer-m-marcel',
            x: 81.88,
            y: 46.72,
        },
        {
            battleKey: 'cooltrainer-f-cristin',
            x: 90.62,
            y: 46.72,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Lilycove City',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 120',
            width: 20,
            x: -0.78,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 122',
            width: 1280,
            x: 50,
            y: 103.12,
        },
        {
            height: 32,
            location: 'Safari Zone',
            subarea: 'Area 1',
            width: 32,
            x: 46.88,
            y: 27.5,
        },
    ],
};

export default ROUTE_121;
