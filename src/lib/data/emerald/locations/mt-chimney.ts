import {
    mtChimneyPostLavaridge,
    mtChimneyPreLavaridge,
} from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MT_CHIMNEY: Location = {
    name: 'Mt. Chimney',
    subareas: [
        {
            name: 'Pre-Lavaridge',
            map: mtChimneyPreLavaridge,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'meteorite',
                    x: 36.25,
                    y: 13.83,
                },
            ],
            battles: [
                {
                    battleKey: 'team-magma-grunt-f-mt-chimney',
                    x: 33.75,
                    y: 34.77,
                },
                {
                    battleKey: 'team-magma-grunt-m-mt-chimney',
                    x: 23.75,
                    y: 34.77,
                },
                {
                    battleKey: 'magma-admin-tabitha',
                    x: 31.25,
                    y: 24.14,
                },
                {
                    battleKey: 'magma-leader-maxie',
                    x: 33.75,
                    y: 13.5,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Jagged Pass',
                    width: 640,
                    x: 50,
                    y: 101.33,
                },
                {
                    height: 32,
                    location: 'Route 112',
                    subarea: 'South',
                    width: 32,
                    x: 45.0,
                    y: 77.66,
                },
            ],
        },
        {
            name: 'Post-Lavaridge',
            map: mtChimneyPostLavaridge,
            mapAnchor: MapAnchor.Bottom,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'meteorite',
                    x: 36.25,
                    y: 13.83,
                },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [{ cost: 200, slug: 'lava-cookie' }],
                    name: 'Old Woman',
                },
            ],
            battles: [
                {
                    battleKey: 'beauty-shirley',
                    x: 68.75,
                    y: 36.9,
                },
                {
                    battleKey: 'beauty-sheila',
                    x: 73.75,
                    y: 15.62,
                },
                {
                    battleKey: 'expert-f-shelby',
                    x: 41.25,
                    y: 39.03,
                },
                {
                    battleKey: 'hiker-sawyer',
                    x: 18.75,
                    y: 15.62,
                },
                {
                    battleKey: 'beauty-melissa',
                    x: 36.25,
                    y: 15.62,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Jagged Pass',
                    width: 640,
                    x: 50,
                    y: 101.33,
                },
                {
                    height: 32,
                    location: 'Route 112',
                    subarea: 'South',
                    width: 32,
                    x: 45.0,
                    y: 77.66,
                },
            ],
        },
    ],
};

export default MT_CHIMNEY;
