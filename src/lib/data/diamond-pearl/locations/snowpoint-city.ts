import { snowpointCity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SNOWPOINT_CITY: Location = {
    name: 'Snowpoint City',
    map: snowpointCity,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: true, slug: 'hyper-potion', x: 92.19, y: 44.53 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 600, slug: 'full-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 700, slug: 'max-repel' },
                { cost: 50, slug: 'snow-mail' },
                { cost: 1000, slug: 'dusk-ball' },
                { cost: 1000, slug: 'quick-ball' },
                { cost: 1000, slug: 'timer-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'snowpoint-city-trade',
    methodSplits: [{ method: EncounterMethod.Trade, split: 'Candice' }],
    transitions: [
        {
            direction: 'left',
            height: 1024,
            location: 'Acuity Lakefront',
            width: 20,
            x: -1.95,
            y: 50,
        },
        {
            height: 32,
            location: 'Snowpoint Gym',
            width: 32,
            x: 48.44,
            y: 47.46,
        },
    ],
};

export default SNOWPOINT_CITY;
