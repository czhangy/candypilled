import {
    oldChateauBedrooms,
    oldChateauDiningRoom,
    oldChateauEntrance,
} from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OLD_CHATEAU: Location = {
    name: 'Old Chateau',
    subareas: [
        {
            name: 'Entrance',
            map: oldChateauEntrance,
            mapAnchor: MapAnchor.Center,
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
            encountersKey: 'old-chateau-entrance',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Fantina' },
            ],
        },
        {
            name: 'Dining Room',
            map: oldChateauDiningRoom,
            mapAnchor: MapAnchor.Center,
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
            encountersKey: 'old-chateau-dining-room',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Fantina' },
            ],
        },
        {
            name: 'Bedrooms',
            map: oldChateauBedrooms,
            mapAnchor: MapAnchor.Center,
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
            encountersKey: 'old-chateau-2f',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Fantina' },
                { method: EncounterMethod.Static, split: 'Fantina' },
            ],
        },
    ],
};

export default OLD_CHATEAU;
