import { celesticRuins, celesticTown } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELESTIC_TOWN: Location = {
    name: 'Celestic Town',
    subareas: [
        {
            name: 'Town',
            map: celesticTown,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'choice-specs',
                    x: 5.47,
                    y: 8.59,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'black-glasses',
                    x: 10.16,
                    y: 8.59,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'wise-glasses',
                    x: 7.81,
                    y: 13.28,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 200, slug: 'poke-ball' },
                        { cost: 600, slug: 'great-ball' },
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
                        { cost: 1000, slug: 'dusk-ball' },
                        { cost: 1000, slug: 'quick-ball' },
                        { cost: 1000, slug: 'timer-ball' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            encountersKey: 'celestic-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Fantina' },
                { method: EncounterMethod.GoodRod, split: 'Fantina' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-celestic-town',
                    x: 48.54,
                    y: 31.45,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Ruins',
                    width: 32,
                    x: 48.44,
                    y: 29.69,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Route 211',
                    subarea: 'East',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Route 210',
                    subarea: 'North',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
            ],
        },
        {
            name: 'Ruins',
            map: celesticRuins,
            mapAnchor: MapAnchor.Center,
            items: [{ count: 1, npc: true, slug: 'surf', x: 50.18, y: 9.35 }],
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Town',
                    width: 32,
                    x: 55.88,
                    y: 92.1,
                },
            ],
        },
    ],
};

export default CELESTIC_TOWN;
