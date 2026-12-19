import { route220 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_220: Location = {
    name: 'Route 220',
    map: route220,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'carbos', x: 61.78, y: 67.32 },
        { count: 1, hidden: false, slug: 'damp-rock', x: 17.99, y: 70.45 },
        { count: 1, hidden: false, slug: 'max-repel', x: 32.06, y: 45.4 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 33.63, y: 82.97 },
    ],
    encountersKey: 'sinnoh-route-220',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
    ],
    battles: [
        {
            battleKey: 'swimmer-f-jessica',
            x: 24.29,
            y: 28.83,
        },
        {
            battleKey: 'swimmer-f-erica',
            x: 14.91,
            y: 35.09,
        },
        {
            battleKey: 'swimmer-m-adrian',
            x: 39.93,
            y: 69.53,
        },
        {
            battleKey: 'swimmer-m-vincent',
            x: 60.26,
            y: 47.61,
        },
        {
            battleKey: 'swimmer-f-katelyn',
            x: 69.65,
            y: 22.56,
        },
        {
            battleKey: 'swimmer-f-claire',
            x: 80.6,
            y: 47.61,
        },
        {
            battleKey: 'swimmer-m-erik',
            x: 80.6,
            y: 66.4,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 219',
            width: 1023,
            x: 50.0,
            y: -1.96,
        },
        {
            direction: 'right',
            height: 511,
            location: 'Route 221',
            width: 20,
            x: 100.98,
            y: 50.0,
        },
    ],
};

export default ROUTE_220;
