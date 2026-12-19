import { trainersSchool } from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TRAINERS_SCHOOL: Location = {
    name: "Trainers' School",
    map: trainersSchool,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'x-attack', x: 3.33, y: 22.08 },
        { count: 1, npc: true, slug: 'town-map', x: 36.88, y: 6.68 },
        { battleKey: 'school-kid-m-harrison', count: 1, slug: 'potion' },
    ],
    battles: [
        {
            battleKey: 'school-kid-m-harrison',
            x: 76.77,
            y: 16.46,
        },
        {
            battleKey: 'school-kid-f-christine',
            x: 90.1,
            y: 16.46,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Jubilife City',
            width: 32,
            x: 43.33,
            y: 94.94,
        },
    ],
};

export default TRAINERS_SCHOOL;
