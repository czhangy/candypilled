import { mauvilleCity } from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MAUVILLE_CITY: Location = {
    name: 'Mauville City',
    map: mauvilleCity,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'x-speed', x: 71.25, y: 97.5 },
        { count: 1, npc: true, slug: 'basement-key', x: 73.75, y: 46.72 },
        { count: 1, npc: true, slug: 'thunderbolt', x: 73.75, y: 46.72 },
        { count: 1, hidden: false, slug: 'mach-bike', x: 86.88, y: 27.5 },
        { count: 1, hidden: false, slug: 'acro-bike', x: 90.62, y: 27.5 },
        { count: 1, hidden: false, slug: 'rock-smash', x: 81.25, y: 72.5 },
        { count: 1, hidden: false, slug: 'coin-case', x: 48.75, y: 72.5 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 350, slug: 'x-speed' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
                { cost: 700, slug: 'guard-spec' },
                { cost: 650, slug: 'dire-hit' },
                { cost: 950, slug: 'x-accuracy' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'coins',
            items: [
                { cost: 1500, slug: 'double-team' },
                { cost: 3500, slug: 'psychic' },
                { cost: 4000, slug: 'flamethrower' },
                { cost: 4000, slug: 'thunderbolt' },
                { cost: 4000, slug: 'ice-beam' },
            ],
            name: 'Prize Exchange',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'rollout',
        },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-wally',
            x: 21.25,
            y: 31.72,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 111',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -3.12,
        },
        { height: 32, location: 'Mauville Gym', width: 32, x: 21.25, y: 25.63 },
        {
            direction: 'left',
            height: 320,
            location: 'Route 117',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 118',
            subarea: 'West',
            width: 20,
            x: 101.56,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 110',
            width: 640,
            x: 50,
            y: 103.12,
        },
    ],
};

export default MAUVILLE_CITY;
