import { sootopolisCity } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOOTOPOLIS_CITY: Location = {
    name: 'Sootopolis City',
    map: sootopolisCity,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'brick-break', x: 15.83, y: 10.83 },
        { count: 1, npc: true, slug: 'waterfall', x: 52.5, y: 30.57 },
    ],
    shops: [
        {
            currency: 'money',
            items: [
                { cost: 1200, slug: 'ultra-ball' },
                { cost: 1200, slug: 'hyper-potion' },
                { cost: 2500, slug: 'max-potion' },
                { cost: 600, slug: 'full-heal' },
                { cost: 1500, slug: 'revive' },
                { cost: 700, slug: 'max-repel' },
                { cost: 500, slug: 'x-attack' },
                { cost: 550, slug: 'x-defense' },
                { cost: 50, slug: 'shadow-mail' },
            ],
            name: 'Poké Mart',
        },
    ],
    encountersKey: 'sootopolis-city',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Juan' },
        { method: EncounterMethod.GoodRod, split: 'Juan' },
        { method: EncounterMethod.SuperRod, split: 'Juan' },
        { method: EncounterMethod.Surf, split: 'Juan' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Underwater',
            subarea: 'Route 126',
            width: 32,
            x: 47.5,
            y: 90,
        },
        {
            height: 32,
            location: 'Cave of Origin',
            subarea: 'Entrance',
            width: 32,
            x: 52.5,
            y: 27.19,
        },
        {
            height: 32,
            location: 'Sootopolis Gym',
            subarea: '1F',
            width: 32,
            x: 52.5,
            y: 53.75,
        },
    ],
};

export default SOOTOPOLIS_CITY;
