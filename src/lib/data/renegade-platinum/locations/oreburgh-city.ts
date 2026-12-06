import {
    oreburghCityCity,
    oreburghCityPokemonCenter,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_CITY: Location = {
    name: 'Oreburgh City',
    subareas: [
        {
            name: 'City',
            map: oreburghCityCity,
            mapAnchor: MapAnchor.TopLeft,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 50, slug: 'tunnel-mail' },
                        { cost: 300, slug: 'heal-ball' },
                        { cost: 1000, slug: 'net-ball' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            encountersKey: 'oreburgh-city-trade',
            items: [
                {
                    category: ItemCategory.EvolutionItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from boy after tour',
                    slug: 'oval-stone',
                },
                {
                    category: ItemCategory.PokeBall,
                    count: 1,
                    hidden: false,
                    method: 'Gift from girl in top-left building',
                    slug: 'dusk-ball',
                },
                {
                    category: ItemCategory.PokeBall,
                    count: 1,
                    hidden: false,
                    method: 'Gift from boy in bottom-right building',
                    slug: 'great-ball',
                },
                {
                    category: ItemCategory.PokeBall,
                    count: 1,
                    hidden: false,
                    method: 'Poké Mart',
                    slug: 'poke-ball',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Trade, split: 'Roark' }],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 207',
                    width: 1024,
                    x: 50.0,
                    y: -0.98,
                },
                {
                    height: 32,
                    location: 'Mining Museum',
                    width: 32,
                    x: 77.34,
                    y: 17.77,
                },
                {
                    height: 32,
                    location: 'Oreburgh Gate',
                    subarea: '1F',
                    width: 32,
                    x: 1.95,
                    y: 21.09,
                },
                {
                    height: 32,
                    location: 'Oreburgh Gym',
                    width: 32,
                    x: 41.63,
                    y: 32.03,
                },
                {
                    height: 32,
                    location: 'Oreburgh Mine',
                    subarea: 'B1F',
                    width: 32,
                    x: 72.75,
                    y: 92.19,
                },
                {
                    height: 32,
                    location: 'Oreburgh City',
                    subarea: 'Pokémon Center',
                    width: 32,
                    x: 74.32,
                    y: 32.13,
                },
            ],
        },
        {
            name: 'Pokémon Center',
            map: oreburghCityPokemonCenter,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'oreburgh-city',
            items: [
                {
                    category: ItemCategory.Consumable,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'power-herb',
                },
                {
                    category: ItemCategory.Consumable,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'mental-herb',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'thick-club',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'twisted-spoon',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'soft-sand',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'focus-band',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Thief shop',
                    slug: 'hard-stone',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Roark' }],
            battles: [
                {
                    battleKey: 'reporter-helen',
                    x: 16.88,
                    y: 18.44,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Oreburgh City',
                    subarea: 'City',
                    width: 32,
                    x: 50,
                    y: 95.81,
                },
            ],
        },
    ],
};

export default OREBURGH_CITY;
