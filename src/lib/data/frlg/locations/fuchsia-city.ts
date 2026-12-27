import { fuchsiaCity } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FUCHSIA_CITY: Location = {
    name: 'Fuchsia City',
    encountersKey: 'fuchsia-city',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Lt. Surge' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: fuchsiaCity,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: true, slug: 'max-revive', x: 69.79, y: 66.25 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 68.23, y: 78.75 },
        { count: 1, hidden: false, slug: 'strength', x: 71.35, y: 78.75 },
        { count: 1, hidden: false, slug: 'good-rod', x: 80.21, y: 78.75 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 600, slug: 'great-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 1500, slug: 'revive' },
                { cost: 600, slug: 'full-heal' },
                { cost: 700, slug: 'max-repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'substitute',
        },
    ],
    transitions: [
        { height: 32, location: 'Fuchsia Gym', width: 32, x: 19.79, y: 80.31 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 19',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 18',
            width: 20,
            x: -1.3,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 15',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
        {
            height: 32,
            location: 'Safari Zone',
            subarea: 'Center',
            width: 32,
            x: 51.04,
            y: 13.44,
        },
    ],
};

export default FUCHSIA_CITY;
