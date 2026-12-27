import { palletTown, palletTownLab } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PALLET_TOWN: Location = {
    name: 'Pallet Town',
    subareas: [
        {
            name: 'Town',
            encountersKey: 'pallet-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Sabrina' },
                { method: EncounterMethod.OldRod, split: 'Misty' },
                { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
                { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
                { method: EncounterMethod.Starter, split: 'Brock' },
            ],
            map: palletTown,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'town-map',
                    x: 64.58,
                    y: 37.5,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pallet Town',
                    subarea: 'Lab',
                    width: 32,
                    x: 68.75,
                    y: 67.5,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 1',
                    width: 384,
                    x: 50.0,
                    y: -3.12,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 21',
                    width: 384,
                    x: 50.0,
                    y: 103.13,
                },
            ],
        },
        {
            name: 'Lab',
            map: palletTownLab,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 5, npc: true, slug: 'poke-ball', x: 50.0, y: 24.53 },
            ],
            battles: [{ battleKey: 'rival-blue-oaks-lab', x: 50.0, y: 54.72 }],
            transitions: [
                {
                    height: 32,
                    location: 'Pallet Town',
                    subarea: 'Town',
                    width: 32,
                    x: 50.0,
                    y: 96.23,
                },
            ],
        },
    ],
};

export default PALLET_TOWN;
