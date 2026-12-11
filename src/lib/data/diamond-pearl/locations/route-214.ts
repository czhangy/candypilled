import { route214 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_214: Location = {
    name: 'Route 214',
    map: route214,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'rare-candy', x: 85.94, y: 8.85 },
        { count: 1, hidden: false, slug: 'x-sp-def', x: 92.19, y: 35.94 },
        { count: 1, hidden: false, slug: 'max-potion', x: 32.81, y: 85.94 },
        { count: 1, hidden: false, slug: 'big-root', x: 64.06, y: 64.06 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 64.06, y: 57.81 },
        { count: 1, hidden: true, slug: 'honey', x: 95.31, y: 43.23 },
        { count: 1, hidden: true, slug: 'tiny-mushroom', x: 57.81, y: 67.19 },
        { count: 1, hidden: false, slug: 'cheri-berry', x: 76.56, y: 21.35 },
        { count: 1, hidden: false, slug: 'sitrus-berry', x: 79.69, y: 21.35 },
        { count: 1, hidden: false, slug: 'chesto-berry', x: 82.81, y: 21.35 },
        { count: 1, hidden: false, slug: 'pomeg-berry', x: 85.94, y: 21.35 },
    ],
    encountersKey: 'sinnoh-route-214',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.Grass, split: 'Maylene' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.OldRod, split: 'Maylene' },
        { method: EncounterMethod.HoneyTree, split: 'Maylene' },
    ],
    battles: [
        {
            battleKey: 'psychic-f-abigail',
            x: 54.79,
            y: 20.9,
        },
        {
            battleKey: 'pi-carlos',
            x: 70.41,
            y: 37.57,
        },
        {
            battleKey: 'collector-brady',
            x: 79.79,
            y: 46.94,
        },
        {
            battleKey: 'beauty-devon',
            x: 86.04,
            y: 50.07,
        },
        {
            battleKey: 'ruin-maniac-bryan',
            x: 32.91,
            y: 53.19,
        },
        {
            battleKey: 'psychic-m-mitchell',
            x: 86.04,
            y: 56.32,
        },
        {
            battleKey: 'collector-jamal',
            x: 48.54,
            y: 63.61,
        },
        {
            battleKey: 'ruin-maniac-hunter',
            x: 54.79,
            y: 71.94,
        },
        {
            battleKey: 'collector-douglas',
            x: 86.04,
            y: 82.36,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Veilstone City',
            subarea: 'City',
            width: 512,
            x: 50,
            y: -0.65,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Valor Lakefront',
            width: 512,
            x: 50,
            y: 100.65,
        },
        {
            height: 32,
            location: 'Ruin Maniac Cave',
            width: 32,
            x: 26.37,
            y: 31.84,
        },
    ],
};

export default ROUTE_214;
