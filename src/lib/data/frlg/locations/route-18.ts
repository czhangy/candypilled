import { route18 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_18: Location = {
    name: 'Route 18',
    encountersKey: 'route-18',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Lt. Surge' },
        { method: EncounterMethod.Trade, split: 'Lt. Surge' },
    ],
    map: route18,
    mapAnchor: MapAnchor.Right,
    battles: [
        { battleKey: 'bird-keeper-jacob', x: 77.5, y: 71.25 },
        { battleKey: 'bird-keeper-wilton', x: 65.83, y: 61.25 },
        { battleKey: 'bird-keeper-ramiro', x: 69.17, y: 76.25 },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Fuchsia City',
            width: 20,
            x: 101.04,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 17',
            width: 960,
            x: 50.0,
            y: -3.12,
        },
    ],
};

export default ROUTE_18;
