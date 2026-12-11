import {
    lilycoveCityBrendan,
    lilycoveCityMay,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LILYCOVE_CITY: Location = {
    name: 'Lilycove City',
    map: { male: lilycoveCityMay, female: lilycoveCityBrendan },
    mapAnchor: MapAnchor.TopLeft,
    items: [
        { count: 1, hidden: false, slug: 'max-repel', x: 76.88, y: 91.25 },
        { count: 1, hidden: false, slug: 'rest', x: 69.38, y: 38.75 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 45.62, y: 78.75 },
        { count: 1, hidden: true, slug: 'pp-up', x: 76.88, y: 18.75 },
        { count: 1, hidden: true, slug: 'poke-ball', x: 80.62, y: 78.75 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 600, slug: 'full-heal' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 1000, slug: 'fluffy-tail' },
            ],
            name: 'Dept. Store 2F Left Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 2500, slug: 'max-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 700, slug: 'max-repel' },
                { cost: 50, slug: 'wave-mail' },
                { cost: 50, slug: 'mech-mail' },
            ],
            name: 'Dept. Store 2F Right Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 9800, slug: 'protein' },
                { cost: 9800, slug: 'calcium' },
                { cost: 9800, slug: 'iron' },
                { cost: 9800, slug: 'zinc' },
                { cost: 9800, slug: 'carbos' },
                { cost: 9800, slug: 'hp-up' },
            ],
            name: 'Dept. Store 3F Left Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 350, slug: 'x-speed' },
                { cost: 350, slug: 'x-sp-atk' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
                { cost: 650, slug: 'dire-hit' },
                { cost: 700, slug: 'guard-spec' },
                { cost: 950, slug: 'x-accuracy' },
            ],
            name: 'Dept. Store 3F Right Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 5500, slug: 'fire-blast' },
                { cost: 5500, slug: 'thunder' },
                { cost: 5500, slug: 'blizzard' },
                { cost: 7500, slug: 'hyper-beam' },
            ],
            name: 'Dept. Store 4F Left Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 3000, slug: 'protect' },
                { cost: 3000, slug: 'safeguard' },
                { cost: 3000, slug: 'reflect' },
                { cost: 3000, slug: 'light-screen' },
            ],
            name: 'Dept. Store 4F Right Cashier',
        },
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'fresh-water' },
                { cost: 300, slug: 'soda-pop' },
                { cost: 350, slug: 'lemonade' },
            ],
            name: 'Dept. Store Rooftop Vending Machine',
        },
    ],
    encountersKey: 'lilycove-city-area',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-may-lilycove',
            gender: 'male',
            x: 34.38,
            y: 18.36,
        },
        {
            battleKey: 'pkmn-trainer-brendan-lilycove',
            gender: 'female',
            x: 34.38,
            y: 18.36,
        },
    ],
    transitions: [
        {
            game: 'Sapphire',
            height: 32,
            location: 'Aqua Hideout',
            subarea: 'Entrance',
            width: 32,
            x: 88.13,
            y: 12.81,
        },
        {
            game: 'Ruby',
            height: 32,
            location: 'Magma Hideout',
            subarea: 'Entrance',
            width: 32,
            x: 88.13,
            y: 12.81,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 124',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 121',
            width: 20,
            x: -0.78,
            y: 50,
        },
    ],
};

export default LILYCOVE_CITY;
