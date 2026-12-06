import { mossdeepCity } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MOSSDEEP_CITY: Location = {
    name: 'Mossdeep City',
    map: mossdeepCity,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 1000, slug: 'net-ball' },
                { cost: 1000, slug: 'dive-ball' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 600, slug: 'full-heal' },
                { cost: 1500, slug: 'revive' },
                { cost: 700, slug: 'max-repel' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'mossdeep-city-area',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    transitions: [
        { height: 32, location: 'Mossdeep Gym', width: 32, x: 48.13, y: 22.97 },
        {
            direction: 'up',
            height: 20,
            location: 'Route 125',
            width: 1280,
            x: 50,
            y: -1.56,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 124',
            width: 20,
            x: -0.78,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 127',
            width: 1280,
            x: 50,
            y: 101.56,
        },
    ],
};

export default MOSSDEEP_CITY;
