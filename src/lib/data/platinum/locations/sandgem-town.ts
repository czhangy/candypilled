import { sandgemTown } from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SANDGEM_TOWN: Location = {
    name: 'Sandgem Town',
    map: sandgemTown,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, npc: true, slug: 'return', x: 26.66, y: 34.57 }],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
            ],
            name: 'Poké Mart',
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Route 201',
            width: 20,
            x: -1.95,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 202',
            width: 512,
            x: 50.0,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 219',
            width: 512,
            x: 50.0,
            y: 101.95,
        },
    ],
};

export default SANDGEM_TOWN;
