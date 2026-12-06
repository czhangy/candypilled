import { pastoriaCity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PASTORIA_CITY: Location = {
    name: 'Pastoria City',
    map: pastoriaCity,
    mapAnchor: MapAnchor.TopRight,
    encountersKey: 'pastoria-city',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Maylene' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.Surf, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-pastoria-city',
            x: 82.08,
            y: 18.85,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Great Marsh',
            subarea: 'Area 6',
            width: 48,
            x: 54.79,
            y: 15.72,
        },
        { height: 32, location: 'Pastoria Gym', width: 32, x: 21.09, y: 42.97 },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 213',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 212',
            subarea: 'South',
            width: 20,
            x: -0.98,
            y: 50,
        },
    ],
};

export default PASTORIA_CITY;
