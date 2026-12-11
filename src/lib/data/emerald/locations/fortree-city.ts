import { fortreeCity } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FORTREE_CITY: Location = {
    name: 'Fortree City',
    map: fortreeCity,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'hidden-power', x: 43.75, y: 17.5 },
        { count: 1, hidden: false, slug: 'mental-herb', x: 81.25, y: 12.5 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 600, slug: 'great-ball' },
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 1500, slug: 'revive' },
                { cost: 500, slug: 'super-repel' },
                { cost: 50, slug: 'wood-mail' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'sleep-talk',
        },
    ],
    encountersKey: 'fortree-city',
    methodSplits: [{ method: EncounterMethod.Trade, split: 'Winona' }],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Route 119',
            subarea: 'Main',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 120',
            width: 20,
            x: 101.56,
            y: 50,
        },
        { height: 32, location: 'Fortree Gym', width: 32, x: 56.25, y: 55.94 },
    ],
};

export default FORTREE_CITY;
