import { rockTunnel1f, rockTunnelB1f } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROCK_TUNNEL: Location = {
    name: 'Rock Tunnel',
    subareas: [
        {
            name: '1F',
            encountersKey: 'rock-tunnel-1f',
            map: rockTunnel1f,
            mapAnchor: MapAnchor.Top,
            battles: [
                { battleKey: 'poke-maniac-ashton', x: 57.29, y: 25.62 },
                { battleKey: 'hiker-lenny', x: 15.62, y: 13.12 },
                { battleKey: 'hiker-oliver', x: 11.46, y: 50.62 },
                { battleKey: 'hiker-lucas', x: 42.71, y: 43.12 },
                { battleKey: 'picnicker-leah', x: 94.79, y: 60.62 },
                { battleKey: 'picnicker-ariana', x: 82.29, y: 68.12 },
                { battleKey: 'picnicker-dana', x: 55.21, y: 70.62 },
            ],
        },
        {
            name: 'B1F',
            encountersKey: 'rock-tunnel-b1f',
            map: rockTunnelB1f,
            mapAnchor: MapAnchor.Top,
            battles: [
                { battleKey: 'poke-maniac-winston', x: 61.46, y: 88.12 },
                { battleKey: 'picnicker-martha', x: 32.29, y: 83.12 },
                { battleKey: 'poke-maniac-steve', x: 48.96, y: 58.13 },
                { battleKey: 'hiker-allen', x: 76.04, y: 28.12 },
                { battleKey: 'hiker-eric', x: 86.46, y: 13.12 },
                { battleKey: 'picnicker-sofia', x: 23.96, y: 38.12 },
                { battleKey: 'hiker-dudley', x: 11.46, y: 28.12 },
                { battleKey: 'poke-maniac-cooper', x: 5.21, y: 15.62 },
            ],
        },
    ],
};

export default ROCK_TUNNEL;
