import {
    twinleafTownHouse,
    twinleafTownTown,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TWINLEAF_TOWN: Location = {
    name: 'Twinleaf Town',
    subareas: [
        {
            name: 'Town',
            map: twinleafTownTown,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'twinleaf-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Roark' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 201',
                    width: 512,
                    x: 50.0,
                    y: -1.95,
                },
                {
                    height: 32,
                    location: 'Twinleaf Town',
                    subarea: 'House',
                    width: 32,
                    x: 64.06,
                    y: 69.9,
                },
            ],
        },
        {
            name: 'House',
            map: twinleafTownHouse,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'twinleaf-town-house',
            items: [
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Mom',
                    slug: 'bicycle',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Mom',
                    slug: 'running-shoes',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Mom',
                    slug: 'journal',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: "Gift from Barry's Mom",
                    slug: 'parcel',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Roark' }],
            transitions: [
                {
                    height: 32,
                    location: 'Twinleaf Town',
                    subarea: 'Town',
                    width: 32,
                    x: 50.57,
                    y: 94.24,
                },
            ],
        },
    ],
};

export default TWINLEAF_TOWN;
