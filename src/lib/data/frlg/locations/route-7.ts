import { route7 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_7: Location = {
    name: 'Route 7',
    encountersKey: 'route-7',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route7,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: true, slug: 'wepear-berry', x: 68.75, y: 77.5 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Celadon City',
            subarea: 'City',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Saffron City',
            subarea: 'City',
            width: 20,
            x: 102.6,
            y: 50.0,
        },
        {
            height: 32,
            location: 'Underground Path',
            subarea: 'East-West Tunnel',
            width: 32,
            x: 31.25,
            y: 72.5,
        },
    ],
};

export default ROUTE_7;
