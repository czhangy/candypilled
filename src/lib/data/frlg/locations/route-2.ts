import { route2 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_2: Location = {
    name: 'Route 2',
    encountersKey: 'route-2',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Brock' },
        { method: EncounterMethod.Trade, split: 'Misty' },
    ],
    map: route2,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'ether', x: 72.92, y: 68.13 },
        { count: 1, hidden: false, slug: 'paralyze-heal', x: 72.92, y: 80.63 },
        { count: 1, hidden: false, slug: 'flash', x: 79.17, y: 58.13 },
    ],
    transitions: [
        {
            height: 32,
            location: "Diglett's Cave",
            subarea: 'North Entrance',
            width: 32,
            x: 72.92,
            y: 14.3,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Pewter City',
            width: 384,
            x: 50.0,
            y: -0.78,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Viridian City',
            width: 384,
            x: 50.0,
            y: 100.78,
        },
        {
            height: 32,
            location: 'Viridian Forest',
            width: 32,
            x: 25.0,
            y: 64.22,
        },
        {
            height: 32,
            location: 'Viridian Forest',
            width: 32,
            x: 25.0,
            y: 16.88,
        },
    ],
};

export default ROUTE_2;
