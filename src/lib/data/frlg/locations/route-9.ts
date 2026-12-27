import { route9 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_9: Location = {
    name: 'Route 9',
    encountersKey: 'route-9',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route9,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'aerial-ace', x: 17.36, y: 87.5 },
        { count: 1, hidden: false, slug: 'burn-heal', x: 90.97, y: 87.5 },
        { count: 1, hidden: true, slug: 'chesto-berry', x: 67.36, y: 12.5 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 88.19, y: 12.5 },
        { count: 1, hidden: true, slug: 'ether', x: 21.53, y: 37.5 },
    ],
    battles: [
        { battleKey: 'picnicker-alicia', x: 20.14, y: 51.25 },
        { battleKey: 'hiker-jeremy', x: 28.47, y: 86.25 },
        { battleKey: 'camper-chris', x: 36.81, y: 36.25 },
        { battleKey: 'bug-catcher-brent', x: 36.81, y: 6.25 },
        { battleKey: 'hiker-alan', x: 85.42, y: 81.25 },
        { battleKey: 'bug-catcher-conner', x: 68.75, y: 36.25 },
        { battleKey: 'camper-drew', x: 50.69, y: 31.25 },
        { battleKey: 'hiker-brice', x: 74.31, y: 11.25 },
        { battleKey: 'picnicker-caitlin', x: 84.03, y: 46.25 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Cerulean City',
            width: 20,
            x: -0.87,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 10',
            subarea: 'North',
            width: 20,
            x: 100.87,
            y: 50.0,
        },
    ],
};

export default ROUTE_9;
