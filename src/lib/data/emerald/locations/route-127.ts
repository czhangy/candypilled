import { route127 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_127: Location = {
    name: 'Route 127',
    map: route127,
    mapAnchor: MapAnchor.TopLeft,
    items: [
        { count: 1, hidden: false, slug: 'zinc', x: 18.12, y: 8.12 },
        { count: 1, hidden: false, slug: 'carbos', x: 80.62, y: 49.38 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 16.88, y: 25.62 },
    ],
    encountersKey: 'hoenn-route-127',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'fisherman-jonah',
            x: 53.12,
            y: 26.68,
        },
        {
            battleKey: 'fisherman-henry',
            x: 68.12,
            y: 17.93,
        },
        {
            battleKey: 'fisherman-roger',
            x: 80.62,
            y: 24.18,
        },
        {
            battleKey: 'cooltrainer-f-athena',
            x: 15.62,
            y: 29.18,
        },
        {
            battleKey: 'bird-keeper-aidan',
            x: 19.38,
            y: 29.18,
        },
        {
            battleKey: 'triathlete-swimmer-m-camden',
            x: 56.88,
            y: 52.93,
        },
        {
            battleKey: 'black-belt-koji',
            x: 79.38,
            y: 79.18,
        },
        {
            battleKey: 'triathlete-swimmer-f-donny',
            x: 23.12,
            y: 85.43,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Mossdeep City',
            subarea: 'City',
            width: 1280,
            x: 50,
            y: -0.78,
        },
        {
            direction: 'left',
            height: 1280,
            location: 'Route 126',
            width: 20,
            x: -0.78,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 128',
            width: 1280,
            x: 50,
            y: 100.78,
        },
    ],
};

export default ROUTE_127;
