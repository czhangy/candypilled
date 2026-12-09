import { verdanturfTown } from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERDANTURF_TOWN: Location = {
    name: 'Verdanturf Town',
    map: verdanturfTown,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, hidden: false, slug: 'attract', x: 17.5, y: 37.5 }],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 1000, slug: 'nest-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 350, slug: 'repel' },
                { cost: 350, slug: 'x-sp-atk' },
                { cost: 1000, slug: 'fluffy-tail' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'fury-cutter',
        },
    ],
    transitions: [
        { height: 32, location: 'Rusturf Tunnel', width: 32, x: 42.5, y: 5.63 },
        {
            direction: 'right',
            height: 320,
            location: 'Route 117',
            width: 20,
            x: 103.12,
            y: 50,
        },
    ],
};

export default VERDANTURF_TOWN;
