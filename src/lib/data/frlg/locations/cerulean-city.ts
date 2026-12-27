import { ceruleanCity } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CERULEAN_CITY: Location = {
    name: 'Cerulean City',
    encountersKey: 'cerulean-city',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
        { method: EncounterMethod.Trade, split: 'Misty' },
    ],
    map: ceruleanCity,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: true, slug: 'rare-candy', x: 38.54, y: 18.75 },
        { count: 1, hidden: false, slug: 'powder-jar', x: 36.46, y: 28.75 },
        { count: 1, hidden: false, slug: 'bicycle', x: 29.17, y: 71.25 },
        {
            battleKey: 'rival-blue-cerulean-city',
            count: 1,
            slug: 'fame-checker',
        },
        {
            battleKey: 'team-rocket-grunt-m-cerulean-city',
            count: 1,
            slug: 'dig',
        },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'powder',
            items: [
                { cost: 50, slug: 'energy-powder' },
                { cost: 80, slug: 'energy-root' },
                { cost: 50, slug: 'heal-powder' },
                { cost: 300, slug: 'revival-herb' },
                { cost: 1000, slug: 'protein' },
                { cost: 1000, slug: 'iron' },
                { cost: 1000, slug: 'carbos' },
                { cost: 1000, slug: 'calcium' },
                { cost: 1000, slug: 'zinc' },
                { cost: 1000, slug: 'hp-up' },
                { cost: 3000, slug: 'pp-up' },
            ],
            name: 'Berry Powder Shop',
        },
    ],
    battles: [
        { battleKey: 'rival-blue-cerulean-city', x: 48.96, y: 13.13 },
        { battleKey: 'team-rocket-grunt-m-cerulean-city', x: 69.79, y: 15.62 },
    ],
    transitions: [
        { height: 32, location: 'Cerulean Gym', width: 32, x: 65.63, y: 53.75 },
        {
            direction: 'up',
            height: 20,
            location: 'Route 24',
            width: 768,
            x: 50.0,
            y: -1.56,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 5',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 4',
            subarea: 'East',
            width: 20,
            x: -1.3,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 9',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
    ],
};

export default CERULEAN_CITY;
