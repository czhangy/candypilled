import {
    sandgemTownLab,
    sandgemTownTown,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SANDGEM_TOWN: Location = {
    name: 'Sandgem Town',
    subareas: [
        {
            name: 'Town',
            map: sandgemTownTown,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            items: [
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Rowan',
                    slug: 'poke-radar',
                },
                {
                    category: ItemCategory.PokeBall,
                    count: 1,
                    hidden: false,
                    method: 'Poké Mart',
                    slug: 'poke-ball',
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 512,
                    location: 'Route 201',
                    width: 20,
                    x: -1.95,
                    y: 50.0,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 202',
                    width: 512,
                    x: 50.0,
                    y: -1.95,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 219',
                    width: 512,
                    x: 50.0,
                    y: 101.95,
                },
                {
                    height: 32,
                    location: 'Sandgem Town',
                    subarea: 'Lab',
                    width: 32,
                    x: 26.56,
                    y: 32.81,
                },
            ],
        },
        {
            name: 'Lab',
            map: sandgemTownLab,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sandgem-town-lab',
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Roark' }],
            transitions: [
                {
                    height: 32,
                    location: 'Sandgem Town',
                    subarea: 'Town',
                    width: 32,
                    x: 32.66,
                    y: 96.4,
                },
            ],
        },
    ],
};

export default SANDGEM_TOWN;
