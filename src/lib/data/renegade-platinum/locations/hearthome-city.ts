import {
    hearthomeCityCity,
    hearthomeCityEastGate,
    hearthomeCityWestGate,
} from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const HEARTHOME_CITY: Location = {
    name: 'Hearthome City',
    subareas: [
        {
            name: 'West Gate',
            map: hearthomeCityWestGate,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    battleKey: 'elite-four-aaron-route-208',
                    count: 99,
                    slug: 'x-scissor',
                },
            ],
            battles: [
                {
                    battleKey: 'elite-four-aaron-route-208',
                    x: 44.8,
                    y: 46.62,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 148,
                    location: 'Route 208',
                    width: 20,
                    x: -5.08,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 148,
                    location: 'Hearthome City',
                    subarea: 'City',
                    width: 20,
                    x: 105.08,
                    y: 50,
                },
            ],
        },
        {
            name: 'City',
            map: hearthomeCityCity,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-mushroom',
                    x: 35.16,
                    y: 14.84,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'shell-bell',
                    x: 72.66,
                    y: 60.16,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'poffin-case',
                    x: 63.28,
                    y: 60.16,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'up-grade',
                    x: 35.16,
                    y: 39.84,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 250, slug: 'awakening' },
                        { cost: 250, slug: 'burn-heal' },
                        { cost: 250, slug: 'ice-heal' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 350, slug: 'repel' },
                        { cost: 50, slug: 'heart-mail' },
                        { cost: 300, slug: 'heal-ball' },
                        { cost: 1000, slug: 'net-ball' },
                        { cost: 1000, slug: 'nest-ball' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Foreign Building',
                    width: 32,
                    x: 19.53,
                    y: 58.89,
                },
                {
                    height: 32,
                    location: 'Hearthome Gym',
                    width: 32,
                    x: 80.57,
                    y: 39.26,
                },
                {
                    height: 32,
                    location: 'Contest Hall',
                    width: 32,
                    x: 49.02,
                    y: 30.08,
                },
                {
                    height: 32,
                    location: 'Poffin House',
                    width: 32,
                    x: 38.48,
                    y: 59.96,
                },
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Hearthome City',
                    subarea: 'West Gate',
                    width: 20,
                    x: -0.98,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 1024,
                    location: 'Hearthome City',
                    subarea: 'East Gate',
                    width: 20,
                    x: 100.98,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 212',
                    subarea: 'North (Galactic)',
                    width: 1024,
                    x: 50,
                    y: 100.98,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Amity Square',
                    width: 1024,
                    x: 50,
                    y: -0.98,
                },
            ],
        },
        {
            name: 'East Gate',
            map: hearthomeCityEastGate,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'pkmn-trainer-barry-hearthome-city-east-gate',
                    x: 69.67,
                    y: 46.62,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 148,
                    location: 'Hearthome City',
                    subarea: 'City',
                    width: 20,
                    x: -5.08,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 148,
                    location: 'Route 209',
                    subarea: 'Main',
                    width: 20,
                    x: 105.08,
                    y: 50,
                },
            ],
        },
    ],
};

export default HEARTHOME_CITY;
