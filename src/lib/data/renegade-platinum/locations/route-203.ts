import { route203 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_203: Location = {
    name: 'Route 203',
    map: route203,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'soothe-bell', x: 47.66, y: 29.69 },
        { count: 1, hidden: false, slug: 'silk-scarf', x: 30.47, y: 45.31 },
        { count: 99, hidden: false, slug: 'endure', x: 42.97, y: 42.19 },
        {
            battleKey: 'pkmn-trainer-barry-route-203',
            count: 1,
            slug: 'exp-share',
        },
    ],
    encountersKey: 'sinnoh-route-203',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Roark' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
        { method: EncounterMethod.PokeRadar, split: 'Roark' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-route-203',
            x: 8.64,
            y: 68.95,
        },
        {
            battleKey: 'youngster-dallas',
            x: 47.71,
            y: 62.7,
        },
        {
            battleKey: 'youngster-michael',
            x: 47.71,
            y: 75.2,
        },
        {
            battleKey: 'youngster-sebastian',
            x: 66.46,
            y: 72.07,
        },
        {
            battleKey: 'lass-kaitlin',
            x: 78.96,
            y: 56.45,
        },
        {
            battleKey: 'lass-madeline',
            x: 85.21,
            y: 56.45,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Jubilife City',
            subarea: 'City',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            height: 32,
            location: 'Oreburgh Gate',
            subarea: '1F',
            width: 32,
            x: 86.82,
            y: 41.99,
        },
    ],
};

export default ROUTE_203;
