import { sunyshoreCity } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SUNYSHORE_CITY: Location = {
    name: 'Sunyshore City',
    map: sunyshoreCity,
    mapAnchor: MapAnchor.BottomLeft,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 50, slug: 'poke-ball' },
                { cost: 150, slug: 'great-ball' },
                { cost: 300, slug: 'ultra-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 2500, slug: 'max-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 600, slug: 'full-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 700, slug: 'max-repel' },
                { cost: 50, slug: 'steel-mail' },
                { cost: 1000, slug: 'luxury-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'sunyshore-city',
    items: [
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from NPC',
            slug: 'hyper-beam',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Flint',
            slug: 'overheat',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Volkner' },
        { method: EncounterMethod.OldRod, split: 'Volkner' },
        { method: EncounterMethod.GoodRod, split: 'Volkner' },
        { method: EncounterMethod.SuperRod, split: 'Volkner' },
    ],
    battles: [
        {
            battleKey: 'arcade-star-dahlia',
            x: 78.96,
            y: 17.3,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1023,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: -0.98,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 223',
            width: 1024,
            x: 50.0,
            y: -0.98,
        },
        {
            height: 32,
            location: 'Sunyshore Gym',
            subarea: 'Room 1',
            width: 32,
            x: 21.09,
            y: 18.18,
        },
        {
            height: 32,
            location: 'Sunyshore Market',
            width: 32,
            x: 28.12,
            y: 41.64,
        },
        {
            height: 32,
            location: 'Vista Lighthouse',
            width: 32,
            x: 85.16,
            y: 85.04,
        },
    ],
};

export default SUNYSHORE_CITY;
