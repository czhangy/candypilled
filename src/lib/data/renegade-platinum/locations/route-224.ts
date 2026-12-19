import { route224Dawn, route224Lucas } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_224: Location = {
    name: 'Route 224',
    map: { male: route224Dawn, female: route224Lucas },
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 1, hidden: false, slug: 'razor-claw', x: 32.03, y: 94.27 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 8.59, y: 52.57 },
        { count: 1, hidden: false, slug: 'destiny-knot', x: 67.97, y: 30.68 },
        { count: 1, hidden: false, slug: 'repeat-ball', x: 92.97, y: 24.43 },
        { count: 1, hidden: false, slug: 'pp-max', x: 63.28, y: 46.32 },
        { count: 1, hidden: false, slug: 'ultra-ball', x: 78.91, y: 30.68 },
        { count: 1, hidden: false, slug: 'up-grade', x: 21.09, y: 64.04 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 27.34, y: 52.57 },
        { count: 1, hidden: true, slug: 'pearl', x: 55.47, y: 57.79 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 69.53, y: 52.57 },
        { count: 1, hidden: true, slug: 'big-pearl', x: 78.91, y: 55.7 },
        { count: 1, hidden: true, slug: 'pearl', x: 83.59, y: 51.53 },
        { count: 1, hidden: true, slug: 'zinc', x: 30.47, y: 86.97 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 69.53, y: 49.45 },
        { count: 5, hidden: false, slug: 'sitrus-berry', x: 66.41, y: 44.23 },
        { count: 5, hidden: false, slug: 'bluk-berry', x: 67.97, y: 44.23 },
        { count: 5, hidden: false, slug: 'nanab-berry', x: 69.53, y: 44.23 },
        { count: 5, hidden: false, slug: 'wepear-berry', x: 71.09, y: 44.23 },
    ],
    encountersKey: 'route-224',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Cynthia' },
        { method: EncounterMethod.Surf, split: 'Cynthia' },
        { method: EncounterMethod.OldRod, split: 'Cynthia' },
        { method: EncounterMethod.GoodRod, split: 'Cynthia' },
        { method: EncounterMethod.SuperRod, split: 'Cynthia' },
    ],
    battles: [
        {
            battleKey: 'ace-trainer-ruben',
            x: 30.52,
            y: 69.9,
        },
        {
            battleKey: 'psychic-brittney',
            x: 8.64,
            y: 58.44,
        },
        {
            battleKey: 'psychic-maxwell',
            x: 18.02,
            y: 51.14,
        },
        {
            battleKey: 'veteran-armando',
            x: 33.64,
            y: 55.31,
        },
        {
            battleKey: 'black-belt-carl',
            x: 58.64,
            y: 54.27,
        },
        {
            battleKey: 'ruin-maniac-larry',
            x: 77.39,
            y: 43.84,
        },
        {
            battleKey: 'ace-trainer-jamie',
            x: 80.52,
            y: 39.67,
        },
        {
            battleKey: 'dragon-tamer-hayden',
            x: 63.33,
            y: 32.38,
        },
        {
            battleKey: 'pkmn-trainer-dawn-route-224',
            gender: 'male',
            x: 69.58,
            y: 12.57,
        },
        {
            battleKey: 'pkmn-trainer-lucas-route-224',
            gender: 'female',
            x: 69.58,
            y: 12.57,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Victory Road',
            subarea: 'Back 3',
            width: 32,
            x: 20.9,
            y: 83.88,
        },
    ],
};

export default ROUTE_224;
