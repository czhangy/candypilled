import {
    rocketHideoutB1f,
    rocketHideoutB2f,
    rocketHideoutB3f,
    rocketHideoutB4f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROCKET_HIDEOUT: Location = {
    name: 'Rocket Hideout',
    subareas: [
        {
            name: 'B1F',
            map: rocketHideoutB1f,
            mapAnchor: MapAnchor.Top,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-1',
                    x: 88.89,
                    y: 36.03,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-2',
                    x: 14.81,
                    y: 27.21,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-3',
                    x: 22.22,
                    y: 94.85,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-4',
                    x: 37.04,
                    y: 65.44,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-5',
                    x: 77.78,
                    y: 80.15,
                },
            ],
        },
        {
            name: 'B2F',
            map: rocketHideoutB2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-6',
                    x: 65.08,
                    y: 28.41,
                },
            ],
        },
        {
            name: 'B3F',
            map: rocketHideoutB3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-7',
                    x: 90.48,
                    y: 34.26,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-8',
                    x: 9.52,
                    y: 75.0,
                },
            ],
        },
        {
            name: 'B4F',
            map: rocketHideoutB4f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-9',
                    x: 17.39,
                    y: 8.65,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-10',
                    x: 69.57,
                    y: 54.81,
                },
                {
                    battleKey: 'team-rocket-grunt-m-rocket-hideout-11',
                    x: 82.61,
                    y: 54.81,
                },
                { battleKey: 'boss-giovanni', x: 82.61, y: 16.35 },
            ],
        },
    ],
};

export default ROCKET_HIDEOUT;
