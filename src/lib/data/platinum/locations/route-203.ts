import { route203 } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_203: Location = {
    name: 'Route 203',
    map: route203,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'repel', x: 47.66, y: 29.69 },
        { count: 1, hidden: false, slug: 'poke-ball', x: 30.47, y: 45.31 },
        { count: 1, hidden: false, slug: 'x-defense', x: 61.72, y: 57.81 },
    ],
    encountersKey: 'sinnoh-route-203',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Roark' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.OldRod, split: 'Roark' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-route-203',
            x: 8.64,
            y: 68.95,
        },
        {
            battleKey: 'youngster-michael',
            x: 19.58,
            y: 43.95,
        },
        {
            battleKey: 'youngster-dallas',
            x: 47.71,
            y: 62.7,
        },
        {
            battleKey: 'youngster-sebastian',
            x: 66.46,
            y: 65.82,
        },
        {
            battleKey: 'lass-kaitlin',
            x: 80.52,
            y: 65.82,
        },
        {
            battleKey: 'lass-madeline',
            x: 75.83,
            y: 37.7,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Jubilife City',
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
