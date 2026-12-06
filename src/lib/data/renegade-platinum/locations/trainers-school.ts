import { trainersSchool } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TRAINERS_SCHOOL: Location = {
    name: "Trainers' School",
    map: trainersSchool,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'trainers-school',
    items: [
        {
            category: ItemCategory.KeyItem,
            count: 1,
            hidden: false,
            method: 'Gift from Barry',
            slug: 'town-map',
        },
        {
            category: ItemCategory.HeldItem,
            count: 1,
            hidden: false,
            method: 'Ground',
            slug: 'scope-lens',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from School Kid Harrison',
            slug: 'hidden-power',
        },
    ],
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
