import { route215 } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, FieldCondition, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_215: Location = {
    name: 'Route 215',
    map: route215,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'razor-fang', x: 52.6, y: 73.44 },
        { count: 1, hidden: false, slug: 'full-heal', x: 64.06, y: 64.06 },
        { count: 1, hidden: false, slug: 'max-ether', x: 25.52, y: 48.44 },
        { count: 99, hidden: false, slug: 'hyper-voice', x: 89.06, y: 35.94 },
        { count: 1, hidden: false, slug: 'black-glasses', x: 46.35, y: 14.06 },
        { count: 1, hidden: false, slug: 'razor-claw', x: 88.02, y: 1.56 },
        { count: 1, hidden: true, slug: 'revive', x: 40.1, y: 20.31 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 86.98, y: 23.44 },
        { count: 1, hidden: true, slug: 'iron', x: 70.31, y: 48.44 },
        { count: 5, hidden: false, slug: 'pecha-berry', x: 54.69, y: 51.56 },
        { count: 5, hidden: false, slug: 'bluk-berry', x: 55.73, y: 51.56 },
        { count: 5, hidden: false, slug: 'wiki-berry', x: 88.02, y: 54.69 },
        { count: 5, hidden: false, slug: 'mago-berry', x: 89.06, y: 54.69 },
        { count: 99, npc: true, slug: 'payback', x: 37.01, y: 68.95 },
    ],
    encountersKey: 'sinnoh-route-215',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Maylene' },
        { method: EncounterMethod.PokeRadar, split: 'Maylene' },
        { method: EncounterMethod.HoneyTree, split: 'Maylene' },
    ],
    battles: [
        {
            battleKey: 'ruin-maniac-calvin',
            fieldCondition: FieldCondition.Rain,
            x: 14.1,
            y: 43.95,
        },
        {
            battleKey: 'jogger-craig',
            fieldCondition: FieldCondition.Rain,
            x: 28.68,
            y: 53.32,
        },
        {
            battleKey: 'black-belt-gregory',
            fieldCondition: FieldCondition.Rain,
            x: 32.85,
            y: 25.2,
        },
        {
            battleKey: 'black-belt-derek',
            fieldCondition: FieldCondition.Rain,
            x: 47.43,
            y: 6.45,
        },
        {
            battleKey: 'black-belt-nathaniel',
            fieldCondition: FieldCondition.Rain,
            x: 70.35,
            y: 18.95,
        },
        {
            battleKey: 'jogger-scott',
            fieldCondition: FieldCondition.Rain,
            x: 81.8,
            y: 40.82,
        },
        {
            battleKey: 'ace-trainer-f-maya',
            fieldCondition: FieldCondition.Rain,
            x: 75.55,
            y: 62.7,
        },
        {
            battleKey: 'ace-trainer-m-dennis',
            fieldCondition: FieldCondition.Rain,
            x: 75.55,
            y: 72.07,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Route 210',
            subarea: 'South',
            width: 20,
            x: -0.65,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Veilstone City',
            subarea: 'City',
            width: 20,
            x: 100.65,
            y: 50.0,
        },
    ],
};

export default ROUTE_215;
