import { canalaveCity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CANALAVE_CITY: Location = {
    name: 'Canalave City',
    map: canalaveCity,
    mapAnchor: MapAnchor.Bottom,
    encountersKey: 'canalave-city',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-canalave-city',
            x: 45.41,
            y: 32.91,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Iron Island',
            subarea: 'Exterior',
            width: 32,
            x: 42.29,
            y: 71.97,
        },
        {
            height: 32,
            location: 'Canalave Gym',
            subarea: '1F',
            width: 32,
            x: 23.44,
            y: 42.19,
        },
        {
            height: 32,
            location: 'Canalave Library',
            subarea: '1F',
            width: 32,
            x: 17.58,
            y: 22.07,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 218',
            width: 20,
            x: 101.95,
            y: 50,
        },
    ],
};

export default CANALAVE_CITY;
