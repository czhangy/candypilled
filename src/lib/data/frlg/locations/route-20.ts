import { route20 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_20: Location = {
    name: 'Route 20',
    encountersKey: 'route-20',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Sabrina' },
        { method: EncounterMethod.GoodRod, split: 'Sabrina' },
        { method: EncounterMethod.SuperRod, split: 'Sabrina' },
    ],
    map: route20,
    mapAnchor: MapAnchor.Right,
    items: [{ count: 1, hidden: true, slug: 'stardust', x: 19.58, y: 32.5 }],
    battles: [
        { battleKey: 'swimmer-m-barry', x: 92.92, y: 46.25 },
        { battleKey: 'swimmer-m-darrin', x: 88.75, y: 56.25 },
        { battleKey: 'swimmer-f-shirley', x: 77.92, y: 51.25 },
        { battleKey: 'swimmer-f-tiffany', x: 45.42, y: 56.25 },
        { battleKey: 'picnicker-irene', x: 61.25, y: 81.25 },
        { battleKey: 'bird-keeper-roger', x: 36.25, y: 46.25 },
        { battleKey: 'swimmer-f-nora', x: 28.75, y: 36.25 },
        { battleKey: 'swimmer-m-dean', x: 19.58, y: 51.25 },
        { battleKey: 'picnicker-missy', x: 13.75, y: 71.25 },
        { battleKey: 'swimmer-f-melissa', x: 7.08, y: 56.25 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Cinnabar Island',
            width: 20,
            x: -0.52,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 19',
            width: 20,
            x: 100.52,
            y: 50.0,
        },
        {
            height: 32,
            location: 'Seafoam Islands',
            subarea: '1F',
            width: 32,
            x: 50.42,
            y: 42.5,
        },
        {
            height: 32,
            location: 'Seafoam Islands',
            subarea: '1F',
            width: 32,
            x: 60.42,
            y: 72.5,
        },
    ],
};

export default ROUTE_20;
