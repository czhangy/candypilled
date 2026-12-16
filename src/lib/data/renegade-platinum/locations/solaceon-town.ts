import { solaceonTown } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_TOWN: Location = {
    name: 'Solaceon Town',
    map: solaceonTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 5, hidden: false, slug: 'persim-berry', x: 33.59, y: 73.44 },
        { count: 5, hidden: false, slug: 'nanab-berry', x: 35.16, y: 73.44 },
        { count: 5, hidden: false, slug: 'nanab-berry', x: 36.72, y: 73.44 },
        { count: 5, hidden: false, slug: 'figy-berry', x: 38.28, y: 73.44 },
        { count: 1, hidden: false, slug: 'pp-up', x: 63.28, y: 70.31 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 78.91, y: 42.19 },
        { count: 1, hidden: true, slug: 'big-mushroom', x: 78.91, y: 1.56 },
        { count: 1, hidden: false, slug: 'seal-case', x: 58.59, y: 51.56 },
        { count: 99, npc: true, slug: 'psychic', x: 80.6, y: 62.7 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 50, slug: 'poke-ball' },
                { cost: 150, slug: 'great-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 50, slug: 'air-mail' },
                { cost: 1000, slug: 'net-ball' },
                { cost: 1000, slug: 'nest-ball' },
                { cost: 1000, slug: 'dusk-ball' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'money',
            items: [
                { cost: 10, slug: 'lucky-punch' },
                { cost: 100, slug: 'light-ball' },
                { cost: 200, slug: 'smoke-ball' },
                { cost: 200, slug: 'life-orb' },
            ],
            name: 'Thief Shop',
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 210',
            subarea: 'South',
            width: 1024,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 209',
            subarea: 'Main',
            width: 1024,
            x: 50,
            y: 101.95,
        },
        {
            height: 32,
            location: 'Pokémon Day Care',
            width: 32,
            x: 14.84,
            y: 16.8,
        },
        {
            height: 32,
            location: 'Solaceon Ruins',
            subarea: '1F',
            width: 32,
            x: 80.57,
            y: 48.05,
        },
        {
            height: 32,
            location: 'Maniac Tunnel',
            width: 32,
            x: 83.69,
            y: 39.06,
        },
    ],
};

export default SOLACEON_TOWN;
