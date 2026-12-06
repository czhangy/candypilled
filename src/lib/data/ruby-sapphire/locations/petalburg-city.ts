import { petalburgCity } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PETALBURG_CITY: Location = {
    name: 'Petalburg City',
    map: petalburgCity,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 550, slug: 'escape-rope' },
                { cost: 350, slug: 'repel' },
                { cost: 350, slug: 'x-speed' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
                { cost: 50, slug: 'orange-mail' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'petalburg-city',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Petalburg Gym',
            width: 32,
            x: 51.67,
            y: 27.5,
        },
        {
            direction: 'left',
            height: 480,
            location: 'Route 104',
            subarea: 'South',
            width: 20,
            x: -2.08,
            y: 50,
        },
        {
            direction: 'right',
            height: 480,
            location: 'Route 102',
            width: 20,
            x: 102.08,
            y: 50,
        },
    ],
};

export default PETALBURG_CITY;
