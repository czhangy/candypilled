import { mtMoon1f, mtMoonB1f, mtMoonB2f } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MT_MOON: Location = {
    name: 'Mt. Moon',
    subareas: [
        {
            name: '1F',
            encountersKey: 'mt-moon-1f',
            map: mtMoon1f,
            mapAnchor: MapAnchor.Bottom,
            battles: [
                { battleKey: 'bug-catcher-kent', x: 15.62, y: 65.62 },
                { battleKey: 'lass-iris', x: 42.71, y: 65.62 },
                { battleKey: 'super-nerd-jovan', x: 63.54, y: 88.12 },
                { battleKey: 'bug-catcher-robby', x: 76.04, y: 75.62 },
                { battleKey: 'lass-miriam', x: 69.79, y: 10.62 },
                { battleKey: 'youngster-josh', x: 28.12, y: 43.12 },
                { battleKey: 'hiker-marcos', x: 15.62, y: 25.62 },
            ],
        },
        {
            name: 'B1F',
            encountersKey: 'mt-moon-b1f',
            map: mtMoonB1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B2F',
            encountersKey: 'mt-moon-b2f',
            map: mtMoonB2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-mt-moon-1',
                    x: 38.54,
                    y: 68.12,
                },
                {
                    battleKey: 'team-rocket-grunt-m-mt-moon-2',
                    x: 73.96,
                    y: 30.63,
                },
                {
                    battleKey: 'team-rocket-grunt-m-mt-moon-3',
                    x: 78.12,
                    y: 53.12,
                },
                {
                    battleKey: 'team-rocket-grunt-m-mt-moon-4',
                    x: 26.04,
                    y: 50.62,
                },
                { battleKey: 'super-nerd-miguel', x: 28.12, y: 28.12 },
            ],
        },
    ],
};

export default MT_MOON;
