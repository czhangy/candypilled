import {
    oldChateauBedrooms,
    oldChateauDiningRoom,
    oldChateauEntrance,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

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
            encountersKey: 'old-chateau-entrance-and-dining-room',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Gardenia' },
            ],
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
                    hidden: false,
                    slug: 'rare-candy',
                    x: 12.14,
                    y: 11.32,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'spell-tag',
                    x: 98.48,
                    y: 41.51,
                },
                { count: 3, hidden: true, slug: 'honey', x: 4.05, y: 91.82 },
                { count: 1, npc: true, slug: 'old-gateau', x: 25.72, y: 6.92 },
            ],
            encountersKey: 'old-chateau-entrance-and-dining-room',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Gardenia' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Entrance',
                    width: 32,
                    x: 49.92,
                    y: 93.71,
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
                    slug: 'old-gateau',
                    x: 6.75,
                    y: 17.54,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'old-gateau',
                    x: 90.39,
                    y: 17.54,
                },
            ],
            encountersKey: 'old-chateau-bedrooms',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Gardenia' },
                { method: EncounterMethod.Static, split: 'Gardenia' },
            ],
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
        },
    ],
};

export default OLD_CHATEAU;
