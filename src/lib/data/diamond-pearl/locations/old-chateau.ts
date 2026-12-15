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
                    x: 9.98,
                    y: 36.07,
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
                    x: 50,
                    y: 96.35,
                },
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Dining Room',
                    width: 32,
                    x: 49.91,
                    y: 21.46,
                },
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Bedrooms',
                    width: 32,
                    x: 49.91,
                    y: 0.91,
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
                    x: 14.84,
                    y: 9.03,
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
                    y: 93.55,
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
                    x: 6.75,
                    y: 17.54,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'substitute',
                    x: 90.39,
                    y: 17.54,
                },
            ],
            encountersKey: 'old-chateau-2f',
            transitions: [
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Entrance',
                    width: 32,
                    x: 49.83,
                    y: 95.32,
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
