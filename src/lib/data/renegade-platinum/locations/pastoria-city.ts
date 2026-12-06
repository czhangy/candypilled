import { pastoriaCity } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PASTORIA_CITY: Location = {
    name: 'Pastoria City',
    map: pastoriaCity,
    mapAnchor: MapAnchor.TopRight,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 50, slug: 'poke-ball' },
                { cost: 150, slug: 'great-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 50, slug: 'air-mail' },
                { cost: 1000, slug: 'nest-ball' },
                { cost: 1000, slug: 'dusk-ball' },
                { cost: 1000, slug: 'quick-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'pastoria-city',
    items: [
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'persim-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 2,
            hidden: false,
            method: 'Berry tree',
            slug: 'nanab-berry',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Wake' },
        { method: EncounterMethod.GoodRod, split: 'Wake' },
        { method: EncounterMethod.SuperRod, split: 'Candice' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-pastoria-city',
            x: 22.71,
            y: 43.85,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Great Marsh',
            subarea: 'Area 6',
            width: 32,
            x: 54.79,
            y: 15.72,
        },
        { height: 32, location: 'Pastoria Gym', width: 32, x: 21.09, y: 42.97 },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 212',
            subarea: 'South',
            width: 20,
            x: -0.98,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 213',
            width: 20,
            x: 100.98,
            y: 50.0,
        },
    ],
};

export default PASTORIA_CITY;
