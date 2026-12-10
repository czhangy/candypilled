import { pastoriaCity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PASTORIA_CITY: Location = {
    name: 'Pastoria City',
    map: pastoriaCity,
    mapAnchor: MapAnchor.TopRight,
    items: [
        { count: 1, hidden: false, slug: 'persim-berry', x: 50.78, y: 44.53 },
        { count: 1, hidden: false, slug: 'persim-berry', x: 55.47, y: 44.53 },
        { count: 1, hidden: false, slug: 'nanab-berry', x: 52.34, y: 44.53 },
        { count: 1, hidden: false, slug: 'nanab-berry', x: 53.91, y: 44.53 },
        { count: 1, hidden: false, slug: 'mystic-water', x: 77.34, y: 46.09 },
        { count: 1, hidden: true, slug: 'full-heal', x: 11.72, y: 89.84 },
        { count: 1, hidden: false, slug: 'macho-brace', x: 39.84, y: 55.47 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'burn-heal' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 500, slug: 'super-repel' },
                { cost: 50, slug: 'air-mail' },
                { cost: 1000, slug: 'nest-ball' },
                { cost: 1000, slug: 'dusk-ball' },
                { cost: 1000, slug: 'quick-ball' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'pastoria-city',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Maylene' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.Surf, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-barry-pastoria-city',
            x: 82.08,
            y: 18.85,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Great Marsh',
            subarea: 'Area 6',
            width: 48,
            x: 54.79,
            y: 15.72,
        },
        { height: 32, location: 'Pastoria Gym', width: 32, x: 21.09, y: 42.97 },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 213',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 212',
            subarea: 'South',
            width: 20,
            x: -0.98,
            y: 50,
        },
    ],
};

export default PASTORIA_CITY;
