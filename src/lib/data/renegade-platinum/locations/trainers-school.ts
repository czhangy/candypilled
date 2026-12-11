import { trainersSchool } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TRAINERS_SCHOOL: Location = {
    name: "Trainers' School",
    map: trainersSchool,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'trainers-school',
    methodSplits: [{ method: EncounterMethod.Egg, split: 'Roark' }],
    battles: [
        {
            battleKey: 'school-kid-harrison',
            x: 76.88,
            y: 15.19,
        },
        {
            battleKey: 'school-kid-christine',
            x: 90.21,
            y: 15.19,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Jubilife City',
            subarea: 'City',
            width: 32,
            x: 43.33,
            y: 94.84,
        },
    ],
};

export default TRAINERS_SCHOOL;
