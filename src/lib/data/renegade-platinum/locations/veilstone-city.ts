import {
    veilstoneCity,
    veilstoneCityPokemonCenter,
    veilstoneCityWarehouse,
} from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VEILSTONE_CITY: Location = {
    name: 'Veilstone City',
    subareas: [
        {
            name: 'City',
            map: veilstoneCity,
            mapAnchor: MapAnchor.TopLeft,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-incense',
                    x: 28.91,
                    y: 58.59,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'dark-pulse',
                    x: 60.16,
                    y: 13.28,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'star-piece',
                    x: 33.59,
                    y: 13.28,
                },
                { count: 1, hidden: true, slug: 'calcium', x: 25.78, y: 25.78 },
                { count: 1, hidden: true, slug: 'pp-up', x: 41.41, y: 36.72 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'star-piece',
                    x: 94.53,
                    y: 85.16,
                },
                { count: 99, npc: true, slug: 'embargo', x: 24.27, y: 75.1 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'coin-case',
                    x: 38.28,
                    y: 74.22,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'dubious-disc',
                    x: 71.09,
                    y: 41.41,
                },
            ],
            shops: [
                {
                    currency: 'coins',
                    items: [
                        { cost: 1000, slug: 'focus-sash' },
                        { cost: 1000, slug: 'wide-lens' },
                        { cost: 1000, slug: 'zoom-lens' },
                        { cost: 1000, slug: 'metronome' },
                        { cost: 1000, slug: 'light-clay' },
                        { cost: 1000, slug: 'expert-belt' },
                        { cost: 1000, slug: 'muscle-band' },
                        { cost: 1000, slug: 'wise-glasses' },
                        { cost: 1000, slug: 'life-orb' },
                        { cost: 1000, slug: 'toxic-orb' },
                        { cost: 1000, slug: 'flame-orb' },
                        { cost: 1000, slug: 'leftovers' },
                        { cost: 1000, slug: 'mental-herb' },
                        { cost: 1000, slug: 'power-herb' },
                        { cost: 1000, slug: 'white-herb' },
                        { cost: 2000, slug: 'king-s-rock' },
                        { cost: 2000, slug: 'metal-coat' },
                        { cost: 2000, slug: 'deep-sea-tooth' },
                        { cost: 2000, slug: 'deep-sea-scale' },
                    ],
                    name: 'Prize Exchange',
                },
            ],
            tagPartner: [
                {
                    battleKey: 'pkmn-trainer-dawn-veilstone-city-tag',
                    gender: 'male',
                },
                {
                    battleKey: 'pkmn-trainer-lucas-veilstone-city-tag',
                    gender: 'female',
                },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-veilstone-city',
                    customHeight: 60,
                    x: 39.89,
                    y: 31.35,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'Warehouse',
                    width: 32,
                    x: 46.19,
                    y: 24.41,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 66.41,
                    y: 21.09,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 71.09,
                    y: 21.09,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: '1F',
                    width: 32,
                    x: 75.78,
                    y: 21.09,
                },
                {
                    height: 32,
                    location: 'Game Corner',
                    width: 32,
                    x: 53.91,
                    y: 74.22,
                },
                {
                    height: 32,
                    location: 'Veilstone Gym',
                    width: 32,
                    x: 19.53,
                    y: 55.27,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '1F',
                    width: 32,
                    x: 46.09,
                    y: 42.77,
                },
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Route 215',
                    width: 20,
                    x: -0.98,
                    y: 50.0,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 214',
                    width: 1024,
                    x: 50.0,
                    y: 100.98,
                },
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'Pokémon Center',
                    width: 32,
                    x: 71.09,
                    y: 55.37,
                },
            ],
        },
        {
            name: 'Pokémon Center',
            map: veilstoneCityPokemonCenter,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    battleKey: 'dragon-tamer-nils',
                    count: 1,
                    slug: 'dragon-scale',
                },
            ],
            battles: [
                {
                    battleKey: 'dragon-tamer-nils',
                    x: 70.21,
                    y: 36.31,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 50,
                    y: 95.81,
                },
            ],
        },
        {
            name: 'Warehouse',
            map: veilstoneCityWarehouse,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'dusk-stone',
                    x: 43.33,
                    y: 20.65,
                },
                { count: 1, hidden: false, slug: 'fly', x: 83.33, y: 61.94 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    subarea: 'City',
                    width: 32,
                    x: 50.42,
                    y: 94.84,
                },
                {
                    height: 32,
                    location: 'Galactic HQ',
                    subarea: 'Warehouse',
                    width: 32,
                    x: 93.13,
                    y: 11.61,
                },
            ],
        },
    ],
};

export default VEILSTONE_CITY;
