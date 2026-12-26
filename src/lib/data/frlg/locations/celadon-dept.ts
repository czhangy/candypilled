import {
    celadonDept1f,
    celadonDept2f,
    celadonDept3f,
    celadonDept4f,
    celadonDept5f,
    celadonDeptRoof,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_DEPT: Location = {
    name: 'Celadon Dept.',
    subareas: [
        {
            name: '1F',
            map: celadonDept1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Celadon City',
                    subarea: 'City',
                    width: 32,
                    x: 19.23,
                    y: 96.72,
                },
                {
                    height: 32,
                    location: 'Celadon City',
                    subarea: 'City',
                    width: 32,
                    x: 80.77,
                    y: 96.72,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '2F',
                    width: 32,
                    x: 24.04,
                    y: 15.57,
                },
            ],
        },
        {
            name: '2F',
            map: celadonDept2f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 600, slug: 'great-ball' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 250, slug: 'awakening' },
                        { cost: 250, slug: 'burn-heal' },
                        { cost: 250, slug: 'ice-heal' },
                        { cost: 500, slug: 'super-repel' },
                    ],
                    name: 'Poké Mart',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 1000, slug: 'roar' },
                        { cost: 7500, slug: 'hyper-beam' },
                        { cost: 2000, slug: 'dig' },
                        { cost: 3000, slug: 'brick-break' },
                        { cost: 3000, slug: 'secret-power' },
                        { cost: 3000, slug: 'attract' },
                    ],
                    name: 'TM Corner',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '1F',
                    width: 32,
                    x: 15.87,
                    y: 19.17,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '3F',
                    width: 32,
                    x: 84.62,
                    y: 15.83,
                },
            ],
        },
        {
            name: '3F',
            map: celadonDept3f,
            mapAnchor: MapAnchor.Center,
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'counter',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '2F',
                    width: 32,
                    x: 84.62,
                    y: 17.5,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '4F',
                    width: 32,
                    x: 15.38,
                    y: 14.17,
                },
            ],
        },
        {
            name: '4F',
            map: celadonDept4f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 1000, slug: 'poke-doll' },
                        { cost: 50, slug: 'retro-mail' },
                        { cost: 2100, slug: 'fire-stone' },
                        { cost: 2100, slug: 'thunder-stone' },
                        { cost: 2100, slug: 'water-stone' },
                        { cost: 2100, slug: 'leaf-stone' },
                    ],
                    name: 'Gift Shop',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '3F',
                    width: 32,
                    x: 15.38,
                    y: 18.33,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '5F',
                    width: 32,
                    x: 84.62,
                    y: 15.0,
                },
            ],
        },
        {
            name: '5F',
            map: celadonDept5f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 500, slug: 'x-attack' },
                        { cost: 550, slug: 'x-defense' },
                        { cost: 350, slug: 'x-speed' },
                        { cost: 350, slug: 'x-sp-atk' },
                        { cost: 950, slug: 'x-accuracy' },
                        { cost: 700, slug: 'guard-spec' },
                        { cost: 650, slug: 'dire-hit' },
                    ],
                    name: 'Battle Items',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 9800, slug: 'hp-up' },
                        { cost: 9800, slug: 'protein' },
                        { cost: 9800, slug: 'iron' },
                        { cost: 9800, slug: 'calcium' },
                        { cost: 9800, slug: 'zinc' },
                        { cost: 9800, slug: 'carbos' },
                    ],
                    name: 'Vitamins',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '4F',
                    width: 32,
                    x: 84.62,
                    y: 17.5,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: 'Roof',
                    width: 32,
                    x: 15.38,
                    y: 14.17,
                },
            ],
        },
        {
            name: 'Roof',
            map: celadonDeptRoof,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    npc: true,
                    slug: 'light-screen',
                    x: 28.95,
                    y: 30.36,
                },
                { count: 1, npc: true, slug: 'safeguard', x: 28.95, y: 30.36 },
                { count: 1, npc: true, slug: 'reflect', x: 28.95, y: 30.36 },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'fresh-water' },
                        { cost: 300, slug: 'soda-pop' },
                        { cost: 350, slug: 'lemonade' },
                    ],
                    name: 'Vending Machines',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '5F',
                    width: 32,
                    x: 82.24,
                    y: 45.54,
                },
            ],
        },
    ],
};

export default CELADON_DEPT;
