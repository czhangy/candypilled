import { rusturfTunnel } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RUSTURF_TUNNEL: Location = {
    name: 'Rusturf Tunnel',
    map: rusturfTunnel,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'poke-ball', x: 9.72, y: 6.25 },
        { count: 1, hidden: false, slug: 'max-ether', x: 84.72, y: 10.42 },
        { count: 1, npc: true, slug: 'strength', x: 65.28, y: 22.27 },
        {
            battleKey: 'team-aqua-grunt-m-rusturf-tunnel',
            count: 1,
            slug: 'devon-goods',
        },
    ],
    encountersKey: 'rusturf-tunnel',
    methodSplits: [{ method: EncounterMethod.Cave, split: 'Roxanne' }],
    battles: [
        {
            battleKey: 'team-aqua-grunt-m-rusturf-tunnel',
            x: 40.28,
            y: 22.27,
        },
        {
            battleKey: 'hiker-mike',
            x: 90.28,
            y: 55.6,
        },
    ],
    transitions: [
        { height: 32, location: 'Route 116', width: 32, x: 12.5, y: 46.61 },
        {
            height: 32,
            location: 'Verdanturf Town',
            width: 32,
            x: 81.94,
            y: 71.61,
        },
        { height: 32, location: 'Route 116', width: 32, x: 51.39, y: 88.28 },
    ],
};

export default RUSTURF_TUNNEL;
