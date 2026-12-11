import { route105 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_105: Location = {
    name: 'Route 105',
    map: route105,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'iron', x: 21.25, y: 91.88 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 38.75, y: 85.62 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 13.75, y: 70.62 },
    ],
    encountersKey: 'hoenn-route-105',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'swimmer-f-imani',
            x: 48.75,
            y: 11.68,
        },
        {
            battleKey: 'swimmer-m-dominik',
            x: 68.75,
            y: 45.43,
        },
        {
            battleKey: 'ruin-maniac-foster',
            x: 43.75,
            y: 60.43,
        },
        {
            battleKey: 'bird-keeper-josue',
            x: 11.25,
            y: 67.93,
        },
        {
            battleKey: 'ruin-maniac-andres',
            x: 11.25,
            y: 72.93,
        },
        {
            battleKey: 'swimmer-f-beverly',
            x: 21.25,
            y: 56.68,
        },
        {
            battleKey: 'swimmer-m-luis',
            x: 48.75,
            y: 75.43,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 104',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -0.78,
        },
        { height: 32, location: 'Island Cave', width: 32, x: 23.75, y: 25.39 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 106',
            width: 640,
            x: 50,
            y: 100.78,
        },
    ],
};

export default ROUTE_105;
