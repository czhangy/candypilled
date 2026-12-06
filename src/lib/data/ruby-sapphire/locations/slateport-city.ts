import {
    slateportCity,
    slateportCityOceanicMuseumAqua,
    slateportCityOceanicMuseumMagma,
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
                    subarea: 'Oceanic Museum',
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
            name: 'Oceanic Museum',
            map: {
                Ruby: slateportCityOceanicMuseumMagma,
                Sapphire: slateportCityOceanicMuseumAqua,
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
                    subarea: 'City',
                    width: 32,
                    x: 32.5,
                    y: 14.58,
                },
            ],
        },
    ],
};

export default SLATEPORT_CITY;
