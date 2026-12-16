import {
    veilstoneStore1f,
    veilstoneStore2f,
    veilstoneStore3f,
    veilstoneStore4f,
    veilstoneStore5f,
    veilstoneStoreB1f,
} from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VEILSTONE_STORE: Location = {
    name: 'Veilstone Store',
    subareas: [
        {
            name: '1F',
            map: veilstoneStore1f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 300, slug: 'potion' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 1200, slug: 'hyper-potion' },
                        { cost: 2500, slug: 'max-potion' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 250, slug: 'burn-heal' },
                        { cost: 250, slug: 'ice-heal' },
                        { cost: 250, slug: 'awakening' },
                        { cost: 600, slug: 'full-heal' },
                    ],
                    name: 'Medicine',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
                        { cost: 150, slug: 'great-ball' },
                        { cost: 300, slug: 'ultra-ball' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 1000, slug: 'poke-doll' },
                        { cost: 350, slug: 'repel' },
                        { cost: 500, slug: 'super-repel' },
                        { cost: 700, slug: 'max-repel' },
                        { cost: 50, slug: 'grass-mail' },
                        { cost: 50, slug: 'flame-mail' },
                        { cost: 50, slug: 'bubble-mail' },
                        { cost: 50, slug: 'space-mail' },
                    ],
                    name: 'Poké Balls & Supplies',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 47.5,
                    y: 95.29,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '2F',
                    width: 32,
                    x: 55.0,
                    y: 55.29,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: 'B1F',
                    width: 32,
                    x: 35.0,
                    y: 55.29,
                },
            ],
        },
        {
            name: '2F',
            map: veilstoneStore2f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 350, slug: 'x-speed' },
                        { cost: 500, slug: 'x-attack' },
                        { cost: 550, slug: 'x-defense' },
                        { cost: 700, slug: 'guard-spec' },
                        { cost: 650, slug: 'dire-hit' },
                        { cost: 950, slug: 'x-accuracy' },
                        { cost: 350, slug: 'x-sp-atk' },
                        { cost: 350, slug: 'x-sp-def' },
                    ],
                    name: 'Battle Items',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 9800, slug: 'protein' },
                        { cost: 9800, slug: 'iron' },
                        { cost: 9800, slug: 'calcium' },
                        { cost: 9800, slug: 'zinc' },
                        { cost: 9800, slug: 'carbos' },
                        { cost: 9800, slug: 'hp-up' },
                    ],
                    name: 'Vitamins',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '1F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '3F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '3F',
            map: veilstoneStore3f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 2100, slug: 'fire-stone' },
                        { cost: 2100, slug: 'ice-stone' },
                        { cost: 2100, slug: 'leaf-stone' },
                        { cost: 2100, slug: 'moon-stone' },
                        { cost: 2100, slug: 'sun-stone' },
                        { cost: 2100, slug: 'thunder-stone' },
                        { cost: 2100, slug: 'water-stone' },
                    ],
                    name: 'Upper Counter',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 2100, slug: 'dawn-stone' },
                        { cost: 2100, slug: 'dusk-stone' },
                        { cost: 100, slug: 'everstone' },
                        { cost: 100, slug: 'hard-stone' },
                        { cost: 2100, slug: 'oval-stone' },
                        { cost: 2100, slug: 'shiny-stone' },
                    ],
                    name: 'Lower Counter',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '2F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '4F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '4F',
            map: veilstoneStore4f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '3F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '5F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '5F',
            map: veilstoneStore5f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    npc: true,
                    slug: 'sticky-barb',
                    x: 47.66,
                    y: 81.57,
                },
                {
                    count: 99,
                    npc: true,
                    slug: 'earthquake',
                    x: 82.66,
                    y: 14.7,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'fresh-water' },
                        { cost: 300, slug: 'soda-pop' },
                        { cost: 350, slug: 'lemonade' },
                    ],
                    name: 'Vending Machine',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '4F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: 'B1F',
            map: veilstoneStoreB1f,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 20, slug: 'figy-berry' },
                        { cost: 20, slug: 'wiki-berry' },
                        { cost: 20, slug: 'mago-berry' },
                        { cost: 20, slug: 'aguav-berry' },
                        { cost: 20, slug: 'iapapa-berry' },
                    ],
                    name: 'Berries',
                },
                {
                    currency: 'money',
                    items: [{ cost: 200, slug: 'lava-cookie' }],
                    name: 'Lava Cookies',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '1F',
                    width: 32,
                    x: 43.48,
                    y: 47.7,
                },
            ],
        },
    ],
};

export default VEILSTONE_STORE;
