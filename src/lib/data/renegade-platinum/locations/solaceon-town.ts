import { solaceonTown } from '@/lib/data/renegade-platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_TOWN: Location = {
    name: 'Solaceon Town',
    map: solaceonTown,
    mapAnchor: MapAnchor.Center,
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
                { cost: 1000, slug: 'net-ball' },
                { cost: 1000, slug: 'nest-ball' },
                { cost: 1000, slug: 'dusk-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    items: [
        {
            category: ItemCategory.Berry,
            count: 1,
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
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'figy-berry',
        },
        {
            category: ItemCategory.KeyItem,
            count: 1,
            hidden: false,
            method: 'Gift from NPC',
            slug: 'seal-case',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Lucian',
            slug: 'psychic',
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 210',
            subarea: 'South',
            width: 1024,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 209',
            subarea: 'Main',
            width: 1024,
            x: 50,
            y: 101.95,
        },
        {
            height: 32,
            location: 'Pokémon Day Care',
            width: 32,
            x: 14.84,
            y: 16.8,
        },
        {
            height: 32,
            location: 'Solaceon Ruins',
            subarea: '1F',
            width: 32,
            x: 80.57,
            y: 48.05,
        },
        {
            height: 32,
            location: 'Maniac Tunnel',
            width: 32,
            x: 83.69,
            y: 39.06,
        },
    ],
};

export default SOLACEON_TOWN;
