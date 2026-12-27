import { route22 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_22: Location = {
    name: 'Route 22',
    encountersKey: 'route-22',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Brock' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: route22,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'rival-blue-route-22-early', x: 67.71, y: 17.71 },
        { battleKey: 'rival-blue-route-22-late', x: 67.71, y: 26.04 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 23',
            width: 768,
            x: 50.0,
            y: -2.6,
        },
        {
            direction: 'right',
            height: 384,
            location: 'Viridian City',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
    ],
};

export default ROUTE_22;
