import {
    jubilifeCityCity,
    jubilifeCityPokemonCenter,
} from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const JUBILIFE_CITY: Location = {
    name: 'Jubilife City',
    subareas: [
        {
            name: 'City',
            map: jubilifeCityCity,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                { count: 1, hidden: false, slug: 'potion', x: 22.66, y: 47.66 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'stardust',
                    x: 63.28,
                    y: 92.97,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'quick-claw',
                    x: 82.03,
                    y: 30.47,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'vs-recorder',
                    x: 72.71,
                    y: 59.47,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'fashion-case',
                    x: 72.71,
                    y: 9.47,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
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
                    battleKey: 'galactic-grunt-m-jubilife-city',
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    x: 72.71,
                    y: 5.57,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Global Terminal',
                    width: 32,
                    x: 33.69,
                    y: 65.63,
                },
                {
                    height: 32,
                    location: 'Jubilife TV',
                    subarea: '1F',
                    width: 32,
                    x: 57.03,
                    y: 24.8,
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
                {
                    height: 32,
                    location: 'Jubilife City',
                    subarea: 'Pokémon Center',
                    width: 32,
                    x: 82.13,
                    y: 62.89,
                },
            ],
        },
        {
            name: 'Pokémon Center',
            map: jubilifeCityPokemonCenter,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'metronome' },
                        { cost: 100, slug: 'sharp-beak' },
                        { cost: 100, slug: 'honey' },
                        { cost: 100, slug: 'poison-barb' },
                        { cost: 10, slug: 'bright-powder' },
                        { cost: 100, slug: 'mystic-water' },
                        { cost: 200, slug: 'everstone' },
                        { cost: 200, slug: 'grip-claw' },
                        { cost: 100, slug: 'black-belt' },
                    ],
                    name: 'Thief Shop',
                },
            ],
            encountersKey: 'jubilife-city',
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Roark' }],
            battles: [
                {
                    battleKey: 'reporter-kayla',
                    x: 16.88,
                    y: 18.44,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Jubilife City',
                    subarea: 'City',
                    width: 32,
                    x: 50,
                    y: 95.81,
                },
            ],
        },
    ],
};

export default JUBILIFE_CITY;
