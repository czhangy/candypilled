import { rustboroCityBrendan, rustboroCityMay } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RUSTBORO_CITY: Location = {
    name: 'Rustboro City',
    map: { male: rustboroCityMay, female: rustboroCityBrendan },
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'x-defense', x: 91.25, y: 85.83 },
        { count: 1, npc: true, slug: 'great-ball', x: 76.25, y: 17.24 },
        { count: 1, hidden: false, slug: 'cut', x: 23.75, y: 64.17 },
        { count: 1, hidden: false, slug: 'letter', x: 28.12, y: 25.83 },
        { count: 1, hidden: false, slug: 'exp-share', x: 31.88, y: 25.83 },
        { count: 1, hidden: false, slug: 'premier-ball', x: 13.75, y: 85.83 },
        { count: 1, hidden: false, slug: 'quick-claw', x: 68.75, y: 57.5 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 350, slug: 'x-speed' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'rustboro-city',
    methodSplits: [
        { method: EncounterMethod.Trade, split: 'Roxanne' },
        { method: EncounterMethod.Gift, split: 'Norman' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-may-rustboro',
            gender: 'male',
            x: 41.25,
            y: 83.91,
        },
        {
            battleKey: 'pkmn-trainer-brendan-rustboro',
            gender: 'female',
            x: 41.25,
            y: 83.91,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 115',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -1.04,
        },
        {
            direction: 'right',
            height: 960,
            location: 'Route 116',
            width: 20,
            x: 101.56,
            y: 50,
        },
        { height: 32, location: 'Rustboro Gym', width: 32, x: 68.75, y: 31.98 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 104',
            subarea: 'North',
            width: 640,
            x: 50,
            y: 101.04,
        },
    ],
};

export default RUSTBORO_CITY;
