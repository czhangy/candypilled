import { canalaveCity } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CANALAVE_CITY: Location = {
    name: 'Canalave City',
    map: canalaveCity,
    mapAnchor: MapAnchor.Bottom,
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
                { cost: 50, slug: 'air-mail' },
                { cost: 1000, slug: 'quick-ball' },
                { cost: 1000, slug: 'timer-ball' },
                { cost: 1000, slug: 'repeat-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'canalave-city',
    items: [
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from NPC',
            slug: 'skill-swap',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Ground',
            slug: 'u-turn',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-canalave-city',
            x: 45.41,
            y: 32.91,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Canalave Gym',
            subarea: '1F',
            width: 32,
            x: 23.44,
            y: 42.19,
        },
        {
            height: 32,
            location: 'Canalave Library',
            subarea: '1F',
            width: 32,
            x: 17.19,
            y: 23.39,
        },
        {
            height: 32,
            location: 'Iron Island',
            subarea: 'Exterior',
            width: 32,
            x: 41.02,
            y: 72.66,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 218',
            width: 20,
            x: 101.95,
            y: 50,
        },
    ],
};

export default CANALAVE_CITY;
