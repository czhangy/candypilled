import {
    magmaHideout1f,
    magmaHideoutB1f,
    magmaHideoutB2f,
    magmaHideoutB3f,
    magmaHideoutB4f,
    magmaHideoutB5f,
    magmaHideoutEntrance,
    magmaHideoutStairs,
} from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MAGMA_HIDEOUT: Location = {
    name: 'Magma Hideout',
    subareas: [
        {
            name: 'Entrance',
            map: magmaHideoutEntrance,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-candy',
                    x: 9.46,
                    y: 53.95,
                },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-2',
                    x: 82.43,
                    y: 53.54,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-1',
                    x: 12.16,
                    y: 14.06,
                },
            ],
            encountersKey: 'magma-hideout',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Winona' }],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B1F',
                    width: 32,
                    x: 85.14,
                    y: 8.72,
                },
                {
                    height: 32,
                    location: 'Jagged Pass',
                    width: 32,
                    x: 28.38,
                    y: 92.76,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: '1F',
                    width: 32,
                    x: 68.92,
                    y: 92.76,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'Stairs',
                    width: 32,
                    x: 55.41,
                    y: 58.72,
                },
            ],
        },
        {
            name: '1F',
            map: magmaHideout1f,
            mapAnchor: MapAnchor.Top,
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-3',
                    x: 65.15,
                    y: 29.09,
                },
                {
                    battleKey: 'team-magma-grunt-f-magma-hideout-14',
                    x: 25.76,
                    y: 21.39,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-5',
                    x: 37.88,
                    y: 36.78,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-4',
                    x: 56.06,
                    y: 49.6,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'Entrance',
                    width: 32,
                    x: 25.76,
                    y: 5.93,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B1F',
                    width: 32,
                    x: 34.85,
                    y: 59.78,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 53.03,
                    y: 87.82,
                },
            ],
        },
        {
            name: 'B1F',
            map: magmaHideoutB1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-elixir',
                    x: 43.88,
                    y: 26.79,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-restore',
                    x: 29.59,
                    y: 23.21,
                },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-7',
                    x: 52.04,
                    y: 40.51,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-8',
                    x: 60.2,
                    y: 29.8,
                },
                {
                    battleKey: 'team-magma-grunt-f-magma-hideout-15',
                    x: 15.31,
                    y: 47.66,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-6',
                    x: 17.35,
                    y: 33.37,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'Entrance',
                    width: 32,
                    x: 74.49,
                    y: 18.75,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: '1F',
                    width: 32,
                    x: 21.43,
                    y: 83.04,
                },
            ],
        },
        {
            name: 'B2F',
            map: magmaHideoutB2f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'nugget', x: 33.93, y: 68.75 },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-9',
                    x: 8.93,
                    y: 30.6,
                },
                {
                    battleKey: 'team-magma-grunt-f-magma-hideout-16',
                    x: 76.79,
                    y: 88.93,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: '1F',
                    width: 32,
                    x: 83.93,
                    y: 13.8,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B3F',
                    width: 32,
                    x: 76.79,
                    y: 38.8,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B4F',
                    width: 32,
                    x: 26.79,
                    y: 92.71,
                },
            ],
        },
        {
            name: 'B3F',
            map: magmaHideoutB3f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'pp-max', x: 22.92, y: 55.88 },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-10',
                    x: 68.75,
                    y: 19.67,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 52.08,
                    y: 95.59,
                },
            ],
        },
        {
            name: 'B4F',
            map: magmaHideoutB4f,
            mapAnchor: MapAnchor.Right,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-revive',
                    x: 5.93,
                    y: 26.79,
                },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-11',
                    x: 53.39,
                    y: 79.8,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-12',
                    x: 51.69,
                    y: 47.66,
                },
                {
                    battleKey: 'team-magma-grunt-m-magma-hideout-13',
                    x: 44.92,
                    y: 47.66,
                },
                {
                    battleKey: 'magma-admin-tabitha-magma-hideout',
                    x: 38.14,
                    y: 15.51,
                },
                {
                    battleKey: 'magma-leader-maxie-magma-hideout',
                    x: 27.97,
                    y: 76.23,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B2F',
                    width: 32,
                    x: 78.81,
                    y: 26.12,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B5F',
                    width: 32,
                    x: 34.75,
                    y: 79.46,
                },
            ],
        },
        {
            name: 'B5F',
            map: magmaHideoutB5f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 28.79,
                    y: 81.25,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B4F',
                    width: 32,
                    x: 50.0,
                    y: 92.71,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'Stairs',
                    width: 32,
                    x: 50.0,
                    y: 5.47,
                },
            ],
        },
        {
            name: 'Stairs',
            map: magmaHideoutStairs,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'Entrance',
                    width: 32,
                    x: 50.0,
                    y: 6.91,
                },
                {
                    height: 32,
                    location: 'Magma Hideout',
                    subarea: 'B5F',
                    width: 32,
                    x: 50.0,
                    y: 77.63,
                },
            ],
        },
    ],
};

export default MAGMA_HIDEOUT;
