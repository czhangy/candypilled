import { vermilionCity } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERMILION_CITY: Location = {
    name: 'Vermilion City',
    encountersKey: 'vermilion-city',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
        { method: EncounterMethod.Trade, split: 'Misty' },
    ],
    map: vermilionCity,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: true, slug: 'max-ether', x: 30.21, y: 28.75 },
        { count: 1, hidden: false, slug: 'old-rod', x: 19.79, y: 16.25 },
        { count: 1, hidden: false, slug: 'bike-voucher', x: 26.04, y: 43.75 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 200, slug: 'poke-ball' },
                { cost: 700, slug: 'super-potion' },
                { cost: 100, slug: 'antidote' },
                { cost: 200, slug: 'paralyze-heal' },
                { cost: 250, slug: 'awakening' },
                { cost: 250, slug: 'ice-heal' },
                { cost: 350, slug: 'repel' },
            ],
            name: 'Poké Mart',
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 640,
            location: 'Route 11',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 6',
            width: 768,
            x: 50.0,
            y: -1.56,
        },
        {
            direction: 'down',
            height: 20,
            location: 'S.S. Anne',
            subarea: 'Exterior',
            width: 768,
            x: 50.0,
            y: 101.56,
        },
        {
            height: 32,
            location: 'Vermilion Gym',
            width: 32,
            x: 30.21,
            y: 63.75,
        },
    ],
};

export default VERMILION_CITY;
