import { pewterCity } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PEWTER_CITY: Location = {
    name: 'Pewter City',
    map: pewterCity,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: true, slug: 'poke-ball', x: 13.54, y: 8.75 },
        { count: 1, hidden: false, slug: 'old-amber', x: 53.13, y: 11.25 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'seismic-toss',
        },
    ],
    transitions: [
        { height: 32, location: 'Pewter Gym', width: 32, x: 32.29, y: 40.31 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 2',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 3',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
    ],
};

export default PEWTER_CITY;
