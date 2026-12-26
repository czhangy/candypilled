import { route3 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_3: Location = {
    name: 'Route 3',
    encountersKey: 'route-3',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Misty' }],
    map: route3,
    mapAnchor: MapAnchor.Left,
    items: [{ count: 1, hidden: true, slug: 'oran-berry', x: 31.55, y: 47.5 }],
    battles: [
        { battleKey: 'lass-janice', x: 23.21, y: 46.25 },
        { battleKey: 'bug-catcher-colton', x: 14.88, y: 31.25 },
        { battleKey: 'youngster-ben', x: 20.83, y: 21.25 },
        { battleKey: 'bug-catcher-greg', x: 30.36, y: 21.25 },
        { battleKey: 'youngster-calvin', x: 35.12, y: 51.25 },
        { battleKey: 'lass-sally', x: 36.31, y: 16.25 },
        { battleKey: 'bug-catcher-james', x: 38.69, y: 31.25 },
        { battleKey: 'lass-robin', x: 48.21, y: 56.25 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Pewter City',
            width: 20,
            x: -0.74,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 4',
            subarea: 'West',
            width: 1344,
            x: 50.0,
            y: -3.12,
        },
    ],
};

export default ROUTE_3;
