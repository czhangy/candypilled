import { jubilifeCity } from '@/lib/data/diamond-pearl/maps';
import { GEN_4_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const JUBILIFE_CITY: Location = {
    name: 'Jubilife City',
    map: jubilifeCity,
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 1, hidden: true, slug: 'paralyze-heal', x: 63.28, y: 92.97 },
        { count: 1, npc: true, slug: 'fashion-case', x: 35.21, y: 31.35 },
        { count: 1, hidden: false, slug: 'quick-claw', x: 80.86, y: 30.47 },
        { count: 1, hidden: false, slug: 'focus-band', x: 83.2, y: 30.47 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 50, slug: 'air-mail' },
                { cost: 300, slug: 'heal-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    tagPartner: [
        {
            battleKey: 'pkmn-trainer-dawn-jubilife-city-tag',
            gender: 'male',
        },
        {
            battleKey: 'pkmn-trainer-lucas-jubilife-city-tag',
            gender: 'female',
        },
    ],
    battles: [
        {
            customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
            battleKey: 'galactic-grunt-m-jubilife-city',
            x: 72.71,
            y: 5.57,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 204',
            subarea: 'South',
            width: 1024,
            x: 50,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 202',
            width: 1024,
            x: 50,
            y: 100.98,
        },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 218',
            width: 20,
            x: -0.98,
            y: 50,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 203',
            width: 20,
            x: 100.98,
            y: 50,
        },
        { height: 32, location: 'GTS', width: 32, x: 33.59, y: 66.41 },
        {
            height: 32,
            location: 'Jubilife TV',
            subarea: '1F',
            width: 32,
            x: 57.03,
            y: 24.22,
        },
        {
            height: 32,
            location: 'Pokétch Co.',
            subarea: '1F',
            width: 32,
            x: 21.09,
            y: 24.02,
        },
        {
            height: 32,
            location: 'Pokétch Co.',
            subarea: '1F',
            width: 32,
            x: 27.34,
            y: 24.02,
        },
        {
            height: 32,
            location: "Trainers' School",
            width: 32,
            x: 63.28,
            y: 63.09,
        },
    ],
};

export default JUBILIFE_CITY;
