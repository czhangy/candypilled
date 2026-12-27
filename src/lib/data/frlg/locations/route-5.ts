import { route5 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_5: Location = {
    name: 'Route 5',
    encountersKey: 'route-5',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Misty' }],
    map: route5,
    mapAnchor: MapAnchor.Top,
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Cerulean City',
            width: 768,
            x: 50.0,
            y: -1.56,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Saffron City',
            subarea: 'City',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            height: 32,
            location: 'Underground Path',
            subarea: 'North-South Tunnel',
            width: 32,
            x: 65.63,
            y: 78.75,
        },
    ],
};

export default ROUTE_5;
