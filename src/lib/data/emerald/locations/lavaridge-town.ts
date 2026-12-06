import { lavaridgeTown } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAVARIDGE_TOWN: Location = {
    name: 'Lavaridge Town',
    map: lavaridgeTown,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 1500, slug: 'revive' },
                { cost: 500, slug: 'super-repel' },
                { cost: 350, slug: 'x-speed' },
            ],
            name: 'Poké Mart',
        },
        {
            currency: 'money',
            items: [
                { cost: 500, slug: 'energy-powder' },
                { cost: 800, slug: 'energy-root' },
                { cost: 450, slug: 'heal-powder' },
                { cost: 2800, slug: 'revival-herb' },
            ],
            name: 'Herb Shop',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'mimic',
        },
    ],
    encountersKey: 'lavaridge-town',
    methodSplits: [{ method: EncounterMethod.Egg, split: 'Flannery' }],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Route 112',
            subarea: 'South',
            width: 20,
            x: 103.12,
            y: 50,
        },
        {
            height: 32,
            location: 'Lavaridge Gym',
            subarea: '1F',
            width: 32,
            x: 27.5,
            y: 75.63,
        },
    ],
};

export default LAVARIDGE_TOWN;
