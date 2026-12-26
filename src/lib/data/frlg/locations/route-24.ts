import { route24 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_24: Location = {
    name: 'Route 24',
    encountersKey: 'route-24',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Misty' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: route24,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'attract', x: 47.92, y: 11.25 },
        { count: 1, hidden: true, slug: 'pecha-berry', x: 81.25, y: 11.25 },
        { battleKey: 'team-rocket-grunt-m-route-24', count: 1, slug: 'nugget' },
    ],
    battles: [
        { battleKey: 'bug-catcher-cale', x: 52.08, y: 78.12 },
        { battleKey: 'lass-ali', x: 43.75, y: 70.62 },
        { battleKey: 'youngster-timmy', x: 52.08, y: 63.12 },
        { battleKey: 'lass-reli', x: 43.75, y: 55.62 },
        { battleKey: 'camper-ethan', x: 52.08, y: 48.12 },
        { battleKey: 'team-rocket-grunt-m-route-24', x: 52.08, y: 38.12 },
        { battleKey: 'camper-shane', x: 22.92, y: 53.12 },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Cerulean City',
            width: 384,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 25',
            width: 20,
            x: 102.6,
            y: 50.0,
        },
    ],
};

export default ROUTE_24;
