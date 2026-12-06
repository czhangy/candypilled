import { snowpointCity } from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SNOWPOINT_CITY: Location = {
    name: 'Snowpoint City',
    map: snowpointCity,
    mapAnchor: MapAnchor.Center,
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
                { cost: 50, slug: 'snow-mail' },
                { cost: 1000, slug: 'dusk-ball' },
                { cost: 1000, slug: 'quick-ball' },
                { cost: 1000, slug: 'timer-ball' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'money',
            items: [
                { cost: 10000, slug: 'dragon-scale' },
                { cost: 10000, slug: 'dubious-disc' },
                { cost: 10000, slug: 'electirizer' },
                { cost: 10000, slug: 'magmarizer' },
                { cost: 10000, slug: 'prism-scale' },
                { cost: 10000, slug: 'protector' },
                { cost: 10000, slug: 'razor-claw' },
                { cost: 10000, slug: 'razor-fang' },
                { cost: 10000, slug: 'reaper-cloth' },
                { cost: 10000, slug: 'up-grade' },
            ],
            name: 'Evolution Item Seller',
        },
    ],
    items: [
        {
            category: ItemCategory.KeyItem,
            count: 1,
            hidden: false,
            method: 'Gift from NPC',
            slug: 'super-rod',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Candice',
            slug: 'avalanche',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Gift from Candice',
            slug: 'rock-climb',
        },
    ],
    battles: [
        {
            battleKey:
                'ace-trainer-snow-m-aran-and-ace-trainer-snow-f-nephenee',
            customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
            x: 46.97,
            y: 9.47,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1024,
            location: 'Acuity Lakefront',
            width: 20,
            x: -1.95,
            y: 50,
        },
        {
            height: 32,
            location: 'Snowpoint Gym',
            width: 32,
            x: 48.44,
            y: 47.46,
        },
        {
            height: 32,
            location: 'Snowpoint Temple',
            subarea: '1F',
            width: 32,
            x: 46.88,
            y: 9.18,
        },
    ],
};

export default SNOWPOINT_CITY;
