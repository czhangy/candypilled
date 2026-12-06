import { hearthomeGym } from '@/lib/data/renegade-platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const HEARTHOME_GYM: Location = {
    name: 'Hearthome Gym',
    map: hearthomeGym,
    mapAnchor: MapAnchor.Bottom,
    items: [
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Fantina',
            slug: 'shadow-ball',
        },
    ],
    battles: [
        {
            battleKey: 'lass-molly',
            x: 35.66,
            y: 73.9,
        },
        {
            battleKey: 'youngster-donny',
            x: 60.66,
            y: 74,
        },
        {
            battleKey: 'school-kid-mackenzie',
            x: 21.37,
            y: 49.8,
        },
        {
            battleKey: 'school-kid-chance',
            x: 74.94,
            y: 50.2,
        },
        {
            battleKey: 'ace-trainer-catherine',
            x: 39.23,
            y: 35.4,
        },
        {
            battleKey: 'ace-trainer-allen',
            x: 67.6,
            y: 37,
        },
        {
            battleKey: 'leader-fantina',
            x: 49.94,
            y: 17.4,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Hearthome City',
            subarea: 'City',
            width: 32,
            x: 49.89,
            y: 98.4,
        },
    ],
};

export default HEARTHOME_GYM;
