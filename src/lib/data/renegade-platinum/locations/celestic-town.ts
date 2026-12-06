import {
    celesticTownRuins,
    celesticTownTown,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELESTIC_TOWN: Location = {
    name: 'Celestic Town',
    subareas: [
        {
            name: 'Town',
            map: celesticTownTown,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'celestic-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-celestic-town',
                    x: 48.54,
                    y: 31.45,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Ruins',
                    width: 32,
                    x: 48.44,
                    y: 29.69,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Route 211',
                    subarea: 'East',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Route 210',
                    subarea: 'North',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
            ],
        },
        {
            name: 'Ruins',
            map: celesticTownRuins,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Gift from NPC',
                    slug: 'surf',
                },
            ],
            battles: [
                {
                    battleKey: 'galactic-boss-cyrus-celestic-ruins',
                    x: 50.18,
                    y: 9.35,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Town',
                    width: 32,
                    x: 55.88,
                    y: 92.1,
                },
            ],
        },
    ],
};

export default CELESTIC_TOWN;
