import { route221 } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_221: Location = {
    name: 'Route 221',
    map: route221,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'protein', x: 16.15, y: 39.06 },
        { count: 1, hidden: false, slug: 'x-scissor', x: 74.48, y: 82.81 },
        { count: 1, hidden: false, slug: 'ultra-ball', x: 33.85, y: 64.06 },
        { count: 1, hidden: false, slug: 'leppa-berry', x: 56.77, y: 70.31 },
        { count: 1, hidden: false, slug: 'pecha-berry', x: 57.81, y: 70.31 },
        { count: 1, hidden: false, slug: 'mago-berry', x: 58.85, y: 70.31 },
        { count: 1, hidden: false, slug: 'hondew-berry', x: 59.9, y: 70.31 },
        { count: 1, hidden: false, slug: 'pure-incense', x: 27.6, y: 20.31 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 45.31, y: 85.94 },
        { count: 1, hidden: true, slug: 'big-mushroom', x: 42.19, y: 4.69 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 58.85, y: 79.69 },
        { count: 1, hidden: true, slug: 'carbos', x: 88.02, y: 73.44 },
        { count: 1, hidden: true, slug: 'max-revive', x: 50.52, y: 67.19 },
    ],
    encountersKey: 'sinnoh-route-221',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
        { method: EncounterMethod.Grass, split: 'Byron' },
        { method: EncounterMethod.HoneyTree, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'swimmer-m-dillon',
            x: 12.01,
            y: 50.2,
        },
        {
            battleKey: 'swimmer-f-vanessa',
            x: 14.1,
            y: 81.45,
        },
        {
            battleKey: 'fisherman-cory',
            x: 27.64,
            y: 72.07,
        },
        {
            battleKey: 'ace-trainer-f-shannon',
            x: 55.76,
            y: 84.57,
        },
        {
            battleKey: 'collector-ivan',
            x: 67.22,
            y: 59.57,
        },
        {
            battleKey: 'ace-trainer-m-jake',
            x: 84.93,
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
            y: 50.0,
        },
    ],
};

export default ROUTE_221;
