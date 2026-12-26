import { twoIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TWO_ISLAND: Location = {
    name: 'Two Island',
    map: twoIsland,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'revive', x: 82.29, y: 82.5 },
        { count: 1, hidden: false, slug: 'moon-stone', x: 82.29, y: 47.5 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 200, slug: 'fresh-water' },
            ],
            name: 'Shop (Stage 1)',
        },
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 300, slug: 'soda-pop' },
                { cost: 200, slug: 'fresh-water' },
            ],
            name: 'Shop (Stage 2)',
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Cape Brink',
            width: 768,
            x: 50.0,
            y: -3.12,
        },
    ],
};

export default TWO_ISLAND;
