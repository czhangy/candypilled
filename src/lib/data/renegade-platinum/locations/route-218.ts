import { route218 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_218: Location = {
    name: 'Route 218',
    map: route218,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'rare-candy', x: 83.59, y: 26.56 },
        { count: 1, hidden: false, slug: 'hyper-potion', x: 46.09, y: 73.44 },
        { count: 5, hidden: false, slug: 'rawst-berry', x: 36.72, y: 51.56 },
        { count: 5, hidden: false, slug: 'persim-berry', x: 38.28, y: 51.56 },
        { count: 5, hidden: false, slug: 'figy-berry', x: 39.84, y: 51.56 },
        { count: 5, hidden: false, slug: 'pinap-berry', x: 41.41, y: 51.56 },
        { count: 99, hidden: false, slug: 'water-pulse', x: 63.28, y: 39.06 },
        { count: 1, hidden: false, slug: 'old-rod', x: 89.84, y: 71.88 },
        { count: 10, hidden: false, slug: 'dive-ball', x: 89.84, y: 71.88 },
    ],
    encountersKey: 'sinnoh-route-218',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Byron' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
        { method: EncounterMethod.HoneyTree, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'fisherman-miguel',
            x: 46.14,
            y: 65.82,
        },
        {
            battleKey: 'fisherman-luc',
            x: 46.14,
            y: 47.07,
        },
        {
            battleKey: 'sailor-skyler',
            x: 19.58,
            y: 31.45,
        },
        {
            battleKey: 'guitarist-tony',
            x: 25.83,
            y: 53.32,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Canalave City',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Jubilife City',
            subarea: 'City',
            width: 20,
            x: 100.98,
            y: 50,
        },
    ],
};

export default ROUTE_218;
