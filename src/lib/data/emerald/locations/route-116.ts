import { route116 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_116: Location = {
    name: 'Route 116',
    map: route116,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 3, hidden: false, slug: 'pinap-berry', x: 18.5, y: 12.5 },
        { count: 2, hidden: false, slug: 'chesto-berry', x: 19.5, y: 12.5 },
        { count: 2, hidden: false, slug: 'chesto-berry', x: 20.5, y: 12.5 },
        { count: 3, hidden: false, slug: 'pinap-berry', x: 21.5, y: 12.5 },
        { count: 1, hidden: false, slug: 'ether', x: 19.5, y: 32.5 },
        { count: 1, hidden: false, slug: 'repel', x: 10.5, y: 87.5 },
        { count: 1, hidden: false, slug: 'hp-up', x: 80.5, y: 42.5 },
        { count: 1, hidden: false, slug: 'x-sp-atk', x: 55.5, y: 62.5 },
        { count: 1, hidden: false, slug: 'potion', x: 34.5, y: 37.5 },
        { count: 1, hidden: true, slug: 'super-potion', x: 22.5, y: 47.5 },
        { count: 1, hidden: true, slug: 'black-glasses', x: 70.5, y: 67.5 },
        { count: 1, npc: true, slug: 'repeat-ball', x: 46.5, y: 56.72 },
    ],
    encountersKey: 'hoenn-route-116',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Roxanne' }],
    battles: [
        {
            battleKey: 'youngster-joey',
            x: 12.5,
            y: 36.72,
        },
        {
            battleKey: 'bug-catcher-jose',
            x: 13.5,
            y: 86.72,
        },
        {
            battleKey: 'school-kid-f-karen',
            x: 22.5,
            y: 81.72,
        },
        {
            battleKey: 'youngster-johnson',
            x: 36.5,
            y: 66.72,
        },
        {
            battleKey: 'hiker-clark',
            x: 36.5,
            y: 86.72,
        },
        {
            battleKey: 'hiker-devan',
            x: 42.5,
            y: 66.72,
        },
        {
            battleKey: 'rich-boy-dawson',
            x: 33.5,
            y: 26.72,
        },
        {
            battleKey: 'lady-sarah',
            x: 33.5,
            y: 41.72,
        },
        {
            battleKey: 'school-kid-m-jerry',
            x: 28.5,
            y: 41.72,
        },
        {
            battleKey: 'lass-janice',
            x: 26.5,
            y: 31.72,
        },
    ],
    transitions: [
        { height: 32, location: 'Rusturf Tunnel', width: 32, x: 47.5, y: 42.5 },
        { height: 32, location: 'Rusturf Tunnel', width: 32, x: 65.5, y: 52.5 },
        {
            direction: 'left',
            height: 320,
            location: 'Rustboro City',
            width: 20,
            x: -0.62,
            y: 50,
        },
    ],
};

export default ROUTE_116;
