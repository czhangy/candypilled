import { fallarborTown } from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FALLARBOR_TOWN: Location = {
    name: 'Fallarbor Town',
    map: fallarborTown,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: true, slug: 'nugget', x: 12.5, y: 77.5 },
        { count: 1, hidden: false, slug: 'return', x: 32.5, y: 87.5 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 500, slug: 'super-repel' },
                { cost: 350, slug: 'x-sp-atk' },
                { cost: 350, slug: 'x-speed' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
                { cost: 650, slug: 'dire-hit' },
                { cost: 700, slug: 'guard-spec' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'metronome',
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Route 113',
            width: 20,
            x: 103.12,
            y: 50,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 114',
            width: 20,
            x: -3.12,
            y: 50,
        },
    ],
};

export default FALLARBOR_TOWN;
