import { route220 } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_220: Location = {
    name: 'Route 220',
    map: route220,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'carbos', x: 61.78, y: 67.32 },
        { count: 1, hidden: false, slug: 'splash-plate', x: 17.99, y: 70.45 },
        { count: 1, hidden: false, slug: 'max-repel', x: 32.06, y: 45.4 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 33.63, y: 82.97 },
    ],
    encountersKey: 'sinnoh-sea-route-220',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'swimmer-f-jessica',
            x: 24.29,
            y: 28.38,
        },
        {
            battleKey: 'swimmer-f-erica',
            x: 14.91,
            y: 34.64,
        },
        {
            battleKey: 'swimmer-m-adrian',
            x: 39.93,
            y: 69.08,
        },
        {
            battleKey: 'swimmer-m-vincent',
            x: 60.26,
            y: 47.16,
        },
        {
            battleKey: 'swimmer-f-katelyn',
            x: 69.65,
            y: 22.11,
        },
        {
            battleKey: 'swimmer-f-claire',
            x: 80.6,
            y: 47.16,
        },
        {
            battleKey: 'swimmer-m-erik',
            x: 80.6,
            y: 65.95,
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
