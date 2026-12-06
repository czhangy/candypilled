import {
    jubilifeCityCity,
    jubilifeCityPokemonCenter,
} from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const JUBILIFE_CITY: Location = {
    name: 'Jubilife City',
    subareas: [
        {
            name: 'City',
            map: jubilifeCityCity,
            mapAnchor: MapAnchor.BottomLeft,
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
            items: [
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Looker',
                    slug: 'vs-recorder',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from man after Galactic Tag',
                    slug: 'fashion-case',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from girl in Jubilife Condominiums',
                    slug: 'quick-claw',
                },
                {
                    category: ItemCategory.PokeBall,
                    count: 1,
                    hidden: false,
                    method: 'Poké Mart',
                    slug: 'poke-ball',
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
            encountersKey: 'jubilife-city',
            items: [
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'metronome',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'sharp-beak',
                },
                {
                    category: ItemCategory.Consumable,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'honey',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'poison-barb',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'bright-powder',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'mystic-water',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'everstone',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'grip-claw',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'black-belt',
                },
            ],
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
