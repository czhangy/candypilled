import {
    mossdeepCity,
    mossdeepCitySpaceCenter1f,
    mossdeepCitySpaceCenter2f,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MOSSDEEP_CITY: Location = {
    name: 'Mossdeep City',
    subareas: [
        {
            name: 'City',
            map: mossdeepCity,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'net-ball',
                    x: 78.12,
                    y: 88.75,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'king-s-rock',
                    x: 29.38,
                    y: 33.36,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-rod',
                    x: 61.88,
                    y: 16.25,
                },
                { count: 1, hidden: false, slug: 'dive', x: 24.38, y: 26.25 },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 1200, slug: 'ultra-ball' },
                        { cost: 1000, slug: 'net-ball' },
                        { cost: 1000, slug: 'dive-ball' },
                        { cost: 1200, slug: 'hyper-potion' },
                        { cost: 600, slug: 'full-heal' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 700, slug: 'max-repel' },
                        { cost: 500, slug: 'x-attack' },
                        { cost: 550, slug: 'x-defense' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            encountersKey: 'mossdeep-city-area',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Mossdeep City',
                    subarea: 'Space Center 1F',
                    width: 32,
                    x: 80.62,
                    y: 33.13,
                },
                {
                    height: 32,
                    location: 'Mossdeep Gym',
                    width: 32,
                    x: 48.13,
                    y: 22.97,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 125',
                    width: 1280,
                    x: 50,
                    y: -1.56,
                },
                {
                    direction: 'left',
                    height: 640,
                    location: 'Route 124',
                    width: 20,
                    x: -0.78,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 127',
                    width: 1280,
                    x: 50,
                    y: 101.56,
                },
            ],
        },
        {
            name: 'Space Center 1F',
            map: mossdeepCitySpaceCenter1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    npc: true,
                    slug: 'sun-stone',
                    x: 40.62,
                    y: 63.44,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Mossdeep City',
                    subarea: 'City',
                    width: 32,
                    x: 50,
                    y: 95,
                },
                {
                    height: 32,
                    location: 'Mossdeep City',
                    subarea: 'Space Center 2F',
                    width: 32,
                    x: 84.38,
                    y: 15,
                },
            ],
        },
        {
            name: 'Space Center 2F',
            map: mossdeepCitySpaceCenter2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Mossdeep City',
                    subarea: 'Space Center 1F',
                    width: 32,
                    x: 84.38,
                    y: 15,
                },
            ],
        },
    ],
};

export default MOSSDEEP_CITY;
