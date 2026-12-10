import {
    lakeVerityPostByron,
    lakeVerityPreByron,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAKE_VERITY: Location = {
    name: 'Lake Verity',
    subareas: [
        {
            name: 'Pre-Byron',
            map: lakeVerityPreByron,
            mapAnchor: MapAnchor.BottomRight,
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Verity Lakefront',
                    width: 1024,
                    x: 50,
                    y: 100.98,
                },
            ],
            encountersKey: 'lake-verity',
            methodSplits: [{ method: EncounterMethod.Starter, split: 'Roark' }],
        },
        {
            name: 'Post-Byron',
            map: lakeVerityPostByron,
            mapAnchor: MapAnchor.BottomRight,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'fire-blast',
                    x: 39.84,
                    y: 85.16,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Verity Lakefront',
                    width: 1024,
                    x: 50,
                    y: 100.98,
                },
                {
                    height: 32,
                    location: 'Verity Cavern',
                    width: 32,
                    x: 50.78,
                    y: 50.59,
                },
            ],
            battles: [
                {
                    customWidth: 134,
                    battleKey: 'galactic-grunt-m-lake-verity-1',
                    x: 73.49,
                    y: 76.66,
                },
                {
                    battleKey: 'galactic-grunt-m-lake-verity-2',
                    x: 75.83,
                    y: 67.29,
                },
                {
                    battleKey: 'galactic-grunt-f-lake-verity',
                    x: 83.81,
                    y: 67.29,
                },
                {
                    battleKey: 'commander-mars-lake-verity',
                    x: 86.94,
                    y: 59.47,
                },
            ],
        },
    ],
};

export default LAKE_VERITY;
