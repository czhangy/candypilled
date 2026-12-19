import { route113 } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_113: Location = {
    name: 'Route 113',
    map: route113,
    mapAnchor: MapAnchor.Right,
    shops: [
        {
            currency: 'ash',
            items: [
                { cost: 250, slug: 'blue-flute' },
                { cost: 500, slug: 'yellow-flute' },
                { cost: 500, slug: 'red-flute' },
                { cost: 1000, slug: 'white-flute' },
                { cost: 1000, slug: 'black-flute' },
            ],
            name: 'Glass Workshop',
        },
    ],
    items: [
        { count: 1, hidden: false, slug: 'max-ether', x: 53.5, y: 37.5 },
        { count: 1, hidden: false, slug: 'super-repel', x: 79.5, y: 27.5 },
        { count: 1, hidden: false, slug: 'hyper-potion', x: 15.5, y: 77.5 },
        { count: 1, hidden: true, slug: 'ether', x: 66.5, y: 17.5 },
        { count: 1, hidden: true, slug: 'double-team', x: 22.5, y: 27.5 },
        { count: 1, hidden: true, slug: 'nugget', x: 73.5, y: 17.5 },
        { count: 1, hidden: false, slug: 'soot-sack', x: 33.5, y: 27.5 },
    ],
    encountersKey: 'hoenn-route-113',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Flannery' }],
    battles: [
        {
            battleKey: 'youngster-jaylen',
            x: 62.5,
            y: 41.72,
        },
        {
            battleKey: 'camper-lawrence',
            customHeight: 57,
            x: 71.5,
            y: 16.72,
        },
        {
            battleKey: 'pokemaniac-wyatt',
            x: 75.5,
            y: 16.72,
        },
        {
            battleKey: 'parasol-lady-madeline',
            x: 51.5,
            y: 56.72,
        },
        {
            battleKey: 'twins-tori-and-tia',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 46.0,
            y: 31.72,
        },
        {
            battleKey: 'ninja-boy-lao',
            x: 29.5,
            y: 31.72,
        },
        {
            battleKey: 'youngster-dillon',
            x: 21.5,
            y: 56.72,
        },
        {
            battleKey: 'picnicker-sophie',
            x: 7.5,
            y: 31.72,
        },
        {
            battleKey: 'bird-keeper-coby',
            x: 7.5,
            y: 66.72,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Route 111',
            subarea: 'North',
            width: 20,
            x: 100.62,
            y: 50,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Fallarbor Town',
            width: 20,
            x: -0.62,
            y: 50,
        },
    ],
};

export default ROUTE_113;
