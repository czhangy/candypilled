import { oreburghCity } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_CITY: Location = {
    name: 'Oreburgh City',
    map: oreburghCity,
    mapAnchor: MapAnchor.TopLeft,
    items: [
        { count: 1, hidden: false, slug: 'dire-hit', x: 61.72, y: 60.16 },
        { count: 1, hidden: false, slug: 'yellow-shard', x: 55.47, y: 58.59 },
        { count: 1, hidden: true, slug: 'pearl', x: 55.47, y: 57.03 },
        { count: 1, hidden: false, slug: 'dusk-ball', x: 24.22, y: 16.41 },
        { count: 1, hidden: false, slug: 'heal-ball', x: 35.16, y: 16.41 },
        { count: 1, hidden: false, slug: 'great-ball', x: 88.28, y: 44.53 },
        { count: 1, npc: true, slug: 'super-potion', x: 88.33, y: 89.16 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 50, slug: 'tunnel-mail' },
                { cost: 300, slug: 'heal-ball' },
                { cost: 1000, slug: 'net-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'oreburgh-city-trade',
    methodSplits: [{ method: EncounterMethod.Trade, split: 'Roark' }],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 207',
            width: 1024,
            x: 50.0,
            y: -0.98,
        },
        {
            height: 32,
            location: 'Mining Museum',
            width: 32,
            x: 77.34,
            y: 17.77,
        },
        {
            height: 32,
            location: 'Oreburgh Gate',
            subarea: '1F',
            width: 32,
            x: 1.95,
            y: 21.09,
        },
        { height: 32, location: 'Oreburgh Gym', width: 32, x: 41.63, y: 32.03 },
        {
            height: 32,
            location: 'Oreburgh Mine',
            subarea: 'B1F',
            width: 32,
            x: 72.75,
            y: 92.19,
        },
    ],
};

export default OREBURGH_CITY;
