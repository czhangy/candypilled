import {
    oldChateauBedrooms,
    oldChateauDiningRoom,
    oldChateauEntrance,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const WALKING_MAYLENE = [{ method: EncounterMethod.Walking, split: 'Maylene' }];

const OLD_CHATEAU: Location = {
    name: 'Old Chateau',
    subareas: [
        {
            name: 'Entrance',
            map: oldChateauEntrance,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'old-gateau',
                    x: 12.3,
                    y: 41.63,
                },
            ],
            encountersKey: 'old-chateau-entrance',
            methodSplits: WALKING_MAYLENE,
            transitions: [
                {
                    height: 32,
                    location: 'Eterna Forest',
                    subarea: 'Interior',
                    width: 32,
                    x: 49.73,
                    y: 94.29,
                },
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Dining Room',
                    width: 32,
                    x: 49.91,
                    y: 40,
                },
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Bedrooms',
                    width: 32,
                    x: 49.91,
                    y: 12.24,
                },
            ],
        },
        {
            name: 'Dining Room',
            map: oldChateauDiningRoom,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'antidote',
                    x: 15.82,
                    y: 25.62,
                },
            ],
            encountersKey: 'old-chateau-dining-room',
            methodSplits: WALKING_MAYLENE,
            transitions: [
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Entrance',
                    width: 32,
                    x: 49.92,
                    y: 91.36,
                },
            ],
        },
        {
            name: 'Bedrooms',
            map: oldChateauBedrooms,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'dread-plate',
                    x: 8.06,
                    y: 26.75,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'substitute',
                    x: 88.84,
                    y: 26.75,
                },
            ],
            encountersKey: 'old-chateau-2f',
            transitions: [
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Entrance',
                    width: 32,
                    x: 49.76,
                    y: 92.5,
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Maylene' },
                { method: EncounterMethod.Static, split: 'Maylene' },
            ],
        },
    ],
};

export default OLD_CHATEAU;
