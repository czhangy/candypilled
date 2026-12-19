import { oldaleTown } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OLDALE_TOWN: Location = {
    name: 'Oldale Town',
    map: oldaleTown,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, npc: true, slug: 'potion', x: 67.5, y: 36.72 }],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
            ],
            name: 'Poké Mart',
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 103',
            subarea: 'West',
            width: 320,
            x: 50,
            y: -3.12,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Route 102',
            width: 20,
            x: -3.12,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 101',
            width: 320,
            x: 50,
            y: 103.12,
        },
    ],
};

export default OLDALE_TOWN;
