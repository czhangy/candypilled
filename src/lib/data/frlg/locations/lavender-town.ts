import { lavenderTown } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAVENDER_TOWN: Location = {
    name: 'Lavender Town',
    map: lavenderTown,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, hidden: false, slug: 'poke-flute', x: 43.75, y: 57.5 }],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 500, slug: 'super-repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Pokémon Tower',
            subarea: '1F',
            width: 32,
            x: 77.08,
            y: 31.25,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 10',
            subarea: 'South',
            width: 384,
            x: 50.0,
            y: -3.12,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 12',
            width: 384,
            x: 50.0,
            y: 103.13,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 8',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
    ],
};

export default LAVENDER_TOWN;
