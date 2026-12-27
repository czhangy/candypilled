import { viridianCity } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_CITY: Location = {
    name: 'Viridian City',
    encountersKey: 'viridian-city',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: viridianCity,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'potion', x: 36.46, y: 13.75 },
        { count: 1, hidden: false, slug: 'parcel', x: 76.04, y: 48.75 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 300, slug: 'potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'dream-eater',
        },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Route 1',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 2',
            width: 768,
            x: 50.0,
            y: -1.56,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 22',
            width: 20,
            x: -1.3,
            y: 50.0,
        },
        { height: 32, location: 'Viridian Gym', width: 32, x: 76.04, y: 26.25 },
    ],
};

export default VIRIDIAN_CITY;
