import { trainersSchool } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TRAINERS_SCHOOL: Location = {
    name: "Trainers' School",
    map: trainersSchool,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'school-kid-m-harrison',
            x: 76.88,
            y: 15.2,
        },
        {
            battleKey: 'school-kid-f-christine',
            x: 90.21,
            y: 15.2,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Jubilife City',
            width: 32,
            x: 43.33,
            y: 94.19,
        },
    ],
};

export default TRAINERS_SCHOOL;
