import { rockTunnel1f, rockTunnelB1f } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROCK_TUNNEL: Location = {
    name: 'Rock Tunnel',
    subareas: [
        {
            name: '1F',
            encountersKey: 'rock-tunnel-1f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Lt. Surge' },
            ],
            map: rockTunnel1f,
            mapAnchor: MapAnchor.Top,
            items: [
                { count: 1, hidden: false, slug: 'repel', x: 78.13, y: 13.75 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 46.88,
                    y: 56.25,
                },
                { count: 1, hidden: false, slug: 'pearl', x: 69.79, y: 56.25 },
            ],
            battles: [
                { battleKey: 'poke-maniac-ashton', x: 57.29, y: 25.62 },
                { battleKey: 'hiker-lenny', x: 15.62, y: 13.12 },
                { battleKey: 'hiker-oliver', x: 11.46, y: 50.62 },
                { battleKey: 'hiker-lucas', x: 42.71, y: 43.12 },
                { battleKey: 'picnicker-leah', x: 94.79, y: 60.62 },
                { battleKey: 'picnicker-ariana', x: 82.29, y: 68.12 },
                { battleKey: 'picnicker-dana', x: 55.21, y: 70.62 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 10',
                    subarea: 'North',
                    width: 32,
                    x: 36.46,
                    y: 4.84,
                },
                {
                    height: 32,
                    location: 'Route 10',
                    subarea: 'South',
                    width: 32,
                    x: 38.54,
                    y: 95.63,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: 'B1F',
                    width: 32,
                    x: 94.79,
                    y: 6.25,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: 'B1F',
                    width: 32,
                    x: 9.38,
                    y: 6.25,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: 'B1F',
                    width: 32,
                    x: 42.71,
                    y: 33.75,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: 'B1F',
                    width: 32,
                    x: 94.79,
                    y: 53.75,
                },
            ],
        },
        {
            name: 'B1F',
            encountersKey: 'rock-tunnel-b1f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Lt. Surge' },
                { method: EncounterMethod.RockSmash, split: 'Giovanni' },
            ],
            map: rockTunnelB1f,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-ether',
                    x: 19.79,
                    y: 6.25,
                },
                { count: 1, hidden: false, slug: 'revive', x: 5.21, y: 93.75 },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'rock-slide',
                },
            ],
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
            transitions: [
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 80.21,
                    y: 70.0,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 69.79,
                    y: 7.5,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 57.29,
                    y: 30.0,
                },
                {
                    height: 32,
                    location: 'Rock Tunnel',
                    subarea: '1F',
                    width: 32,
                    x: 5.21,
                    y: 7.5,
                },
            ],
        },
    ],
};

export default ROCK_TUNNEL;
