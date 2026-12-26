import { route11 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_11: Location = {
    name: 'Route 11',
    encountersKey: 'route-11',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Misty' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
        { method: EncounterMethod.Trade, split: 'Misty' },
    ],
    map: route11,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'awakening', x: 18.75, y: 17.5 },
        { count: 1, hidden: false, slug: 'x-defense', x: 59.03, y: 62.5 },
        { count: 1, hidden: false, slug: 'great-ball', x: 88.19, y: 67.5 },
        { count: 1, hidden: true, slug: 'escape-rope', x: 81.25, y: 27.5 },
        { count: 1, hidden: false, slug: 'itemfinder', x: 81.25, y: 52.5 },
    ],
    battles: [
        { battleKey: 'youngster-eddie', x: 27.08, y: 41.25 },
        { battleKey: 'gamer-hugo', x: 22.92, y: 86.25 },
        { battleKey: 'engineer-bernie', x: 45.14, y: 91.25 },
        { battleKey: 'youngster-dave', x: 39.58, y: 51.25 },
        { battleKey: 'youngster-dillon', x: 43.75, y: 41.25 },
        { battleKey: 'gamer-jasper', x: 53.47, y: 76.25 },
        { battleKey: 'engineer-braxton', x: 59.03, y: 41.25 },
        { battleKey: 'gamer-darian', x: 70.14, y: 21.25 },
        { battleKey: 'youngster-yasu', x: 70.14, y: 71.25 },
        { battleKey: 'gamer-dirk', x: 79.86, y: 81.25 },
    ],
    transitions: [
        {
            height: 32,
            location: "Diglett's Cave",
            subarea: 'South Entrance',
            width: 32,
            x: 9.03,
            y: 37.19,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Vermilion City',
            width: 20,
            x: -0.87,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 12',
            width: 20,
            x: 100.87,
            y: 50.0,
        },
    ],
};

export default ROUTE_11;
