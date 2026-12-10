import { route221 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_221: Location = {
    name: 'Route 221',
    map: route221,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'protein', x: 16.16, y: 39.06 },
        { count: 1, hidden: false, slug: 'x-scissor', x: 74.53, y: 82.81 },
        { count: 1, hidden: false, slug: 'honey', x: 33.88, y: 64.06 },
        { count: 1, hidden: false, slug: 'pure-incense', x: 27.62, y: 20.31 },
        { count: 1, hidden: true, slug: 'honey', x: 45.34, y: 85.94 },
        { count: 1, hidden: true, slug: 'tiny-mushroom', x: 41.17, y: 7.81 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 58.89, y: 82.81 },
        { count: 1, hidden: true, slug: 'carbos', x: 80.78, y: 89.06 },
        { count: 1, hidden: true, slug: 'max-revive', x: 50.55, y: 67.19 },
        { count: 1, hidden: false, slug: 'leppa-berry', x: 56.81, y: 70.31 },
        { count: 1, hidden: false, slug: 'pecha-berry', x: 57.85, y: 70.31 },
        { count: 1, hidden: false, slug: 'mago-berry', x: 58.89, y: 70.31 },
        { count: 1, hidden: false, slug: 'hondew-berry', x: 59.93, y: 70.31 },
    ],
    encountersKey: 'sinnoh-route-221',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
        { method: EncounterMethod.HoneyTree, split: 'Byron' },
        { method: EncounterMethod.Grass, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'swimmer-m-dillon',
            x: 12.02,
            y: 50.64,
        },
        {
            battleKey: 'swimmer-f-vanessa',
            x: 14.1,
            y: 81.89,
        },
        {
            battleKey: 'fisherman-cory',
            x: 27.65,
            y: 72.07,
        },
        {
            battleKey: 'ace-trainer-f-shannon',
            x: 55.8,
            y: 84.57,
        },
        {
            battleKey: 'collector-ivan',
            x: 67.26,
            y: 59.57,
        },
        {
            battleKey: 'ace-trainer-m-jake',
            x: 84.98,
            y: 65.82,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Route 220',
            width: 20,
            x: -0.65,
            y: 50,
        },
    ],
};

export default ROUTE_221;
