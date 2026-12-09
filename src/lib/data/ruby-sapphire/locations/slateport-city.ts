import {
    slateportCity,
    slateportCityOceanicMuseum1fAqua,
    slateportCityOceanicMuseum1fMagma,
    slateportCityOceanicMuseum2fAqua,
    slateportCityOceanicMuseum2fMagma,
} from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_HEIGHT } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SLATEPORT_CITY: Location = {
    name: 'Slateport City',
    subareas: [
        {
            name: 'City',
            map: slateportCity,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'pokeblock-case',
                    x: 24.38,
                    y: 20.83,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'torment',
                    x: 28.12,
                    y: 20.83,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'soothe-bell',
                    x: 11.25,
                    y: 44.17,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'deep-sea-tooth',
                    x: 69.38,
                    y: 20.83,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'deep-sea-scale',
                    x: 73.12,
                    y: 20.83,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'poke-ball' },
                        { cost: 600, slug: 'great-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 350, slug: 'repel' },
                        { cost: 50, slug: 'harbor-mail' },
                    ],
                    name: 'Poké Mart',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 9800, slug: 'protein' },
                        { cost: 9800, slug: 'iron' },
                        { cost: 9800, slug: 'carbos' },
                        { cost: 9800, slug: 'zinc' },
                        { cost: 9800, slug: 'calcium' },
                        { cost: 9800, slug: 'hp-up' },
                    ],
                    name: 'Energy Guru',
                },
                {
                    currency: 'money',
                    items: [
                        { cost: 3000, slug: 'hidden-power' },
                        { cost: 3000, slug: 'secret-power' },
                    ],
                    name: 'TM Shop',
                },
            ],
            encountersKey: 'slateport-city-area',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Slateport City',
                    subarea: 'Oceanic Museum 1F',
                    width: 32,
                    x: 77.5,
                    y: 43.75,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 110',
                    width: 640,
                    x: 50,
                    y: -1.04,
                },
                {
                    direction: 'right',
                    height: 960,
                    location: 'Route 134',
                    width: 20,
                    x: 101.56,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 109',
                    subarea: 'Beach',
                    width: 640,
                    x: 50,
                    y: 101.04,
                },
            ],
        },
        {
            name: 'Oceanic Museum 1F',
            map: {
                Ruby: slateportCityOceanicMuseum1fMagma,
                Sapphire: slateportCityOceanicMuseum1fAqua,
            },
            mapAnchor: MapAnchor.Center,
            items: [{ count: 1, npc: true, slug: 'thief', x: 47.5, y: 48.26 }],
            transitions: [
                {
                    height: 32,
                    location: 'Slateport City',
                    subarea: 'City',
                    width: 32,
                    x: 50,
                    y: 94.44,
                },
                {
                    height: 32,
                    location: 'Slateport City',
                    subarea: 'Oceanic Museum 2F',
                    width: 32,
                    x: 32.5,
                    y: 14.58,
                },
            ],
        },
        {
            name: 'Oceanic Museum 2F',
            map: {
                Ruby: slateportCityOceanicMuseum2fMagma,
                Sapphire: slateportCityOceanicMuseum2fAqua,
            },
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-oceanic-museum',
                    game: 'Ruby',
                    customHeight: GEN_3_TRUE_DOUBLE_HEIGHT,
                    x: 52.5,
                    y: 64.74,
                },
                {
                    battleKey: 'team-aqua-grunt-m-oceanic-museum',
                    game: 'Sapphire',
                    customHeight: GEN_3_TRUE_DOUBLE_HEIGHT,
                    x: 52.5,
                    y: 64.74,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Slateport City',
                    subarea: 'Oceanic Museum 1F',
                    width: 32,
                    x: 32.5,
                    y: 14.58,
                },
            ],
        },
    ],
};

export default SLATEPORT_CITY;
