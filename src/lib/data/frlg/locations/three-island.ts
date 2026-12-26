import { threeIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const THREE_ISLAND: Location = {
    name: 'Three Island',
    map: threeIsland,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'zinc', x: 77.08, y: 43.75 },
        { count: 1, hidden: true, slug: 'pp-up', x: 22.92, y: 33.75 },
        { count: 1, npc: true, slug: 'full-restore', x: 31.25, y: 60.63 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 600, slug: 'full-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 700, slug: 'max-repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    battles: [
        {
            battleKey: 'biker-gang',
            customWidth: 67,
            customHeight: 57,
            x: 41.67,
            y: 58.13,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 640,
            location: 'Bond Bridge',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Three Isle Port',
            width: 384,
            x: 50.0,
            y: 101.56,
        },
    ],
};

export default THREE_ISLAND;
