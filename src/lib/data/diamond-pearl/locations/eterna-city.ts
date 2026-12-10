import { eternaCity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ETERNA_CITY: Location = {
    name: 'Eterna City',
    map: eternaCity,
    mapAnchor: MapAnchor.TopLeft,
    items: [
        { count: 1, hidden: false, slug: 'thief', x: 61.72, y: 7.03 },
        { count: 1, hidden: false, slug: 'super-potion', x: 46.09, y: 72.66 },
        { count: 1, hidden: true, slug: 'draco-plate', x: 61.72, y: 14.84 },
        { count: 1, hidden: true, slug: 'pp-up', x: 92.97, y: 8.59 },
        { count: 1, npc: true, slug: 'cut', x: 36.77, y: 17.29 },
        { count: 1, hidden: false, slug: 'recycle', x: 42.97, y: 57.03 },
        { count: 1, hidden: false, slug: 'up-grade', x: 16.41, y: 78.91 },
        { count: 1, hidden: false, slug: 'exp-share', x: 26.71, y: 92.09 },
        { count: 1, hidden: false, slug: 'explorer-kit', x: 35.16, y: 28.91 },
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
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 50, slug: 'air-mail' },
                { cost: 300, slug: 'heal-ball' },
                { cost: 1000, slug: 'net-ball' },
                { cost: 1000, slug: 'nest-ball' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'money',
            items: [
                { cost: 450, slug: 'heal-powder' },
                { cost: 500, slug: 'energy-powder' },
                { cost: 800, slug: 'energy-root' },
                { cost: 2800, slug: 'revival-herb' },
            ],
            name: 'Herb Shop',
        },
    ],
    encountersKey: 'eterna-city-area',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Gardenia' },
        { method: EncounterMethod.Trade, split: 'Gardenia' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.Surf, split: 'Byron' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Team Galactic Eterna Building',
            subarea: '1F',
            width: 32,
            x: 27.44,
            y: 11.33,
        },
        { height: 32, location: 'Cycle Shop', width: 32, x: 35.35, y: 43.95 },
        { height: 32, location: 'Eterna Gym', width: 32, x: 38.57, y: 78.22 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 206',
            width: 1024,
            x: 50,
            y: 100.98,
        },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 205',
            subarea: 'North',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 211',
            subarea: 'West',
            width: 20,
            x: 100.98,
            y: 50,
        },
    ],
};

export default ETERNA_CITY;
