import { route12 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_12: Location = {
    name: 'Route 12',
    encountersKey: 'route-12',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Lt. Surge' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Lt. Surge' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
        { method: EncounterMethod.Static, split: 'Lt. Surge' },
    ],
    map: route12,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'skill-swap', x: 77.08, y: 30.42 },
        { count: 1, hidden: false, slug: 'iron', x: 39.58, y: 84.58 },
        { count: 1, hidden: true, slug: 'hyper-potion', x: 77.08, y: 47.92 },
        { count: 1, hidden: true, slug: 'leftovers', x: 60.42, y: 58.75 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 39.58, y: 97.08 },
        { count: 1, hidden: false, slug: 'return', x: 60.42, y: 12.92 },
        { count: 1, hidden: false, slug: 'super-rod', x: 52.08, y: 72.08 },
    ],
    battles: [
        { battleKey: 'fisherman-ned', x: 72.92, y: 26.88 },
        { battleKey: 'fisherman-chip', x: 39.58, y: 33.54 },
        { battleKey: 'fisherman-hank', x: 68.75, y: 39.38 },
        { battleKey: 'fisherman-elliot', x: 56.25, y: 49.38 },
        {
            battleKey: 'young-couple-gia-and-jes',
            customHeight: 41,
            x: 81.25,
            y: 53.12,
        },
        { battleKey: 'rocker-luca', x: 56.25, y: 76.88 },
        { battleKey: 'camper-justin', x: 43.75, y: 82.71 },
        { battleKey: 'fisherman-andrew', x: 77.08, y: 90.21 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Lavender Town',
            width: 384,
            x: 50.0,
            y: -0.52,
        },
        {
            direction: 'left',
            height: 1920,
            location: 'Route 11',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 13',
            width: 384,
            x: 50.0,
            y: 100.52,
        },
    ],
};

export default ROUTE_12;
