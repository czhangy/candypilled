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
        },
        {
            name: 'B1F',
            encountersKey: 'rock-tunnel-b1f',
            map: rockTunnelB1f,
            mapAnchor: MapAnchor.Top,
        },
    ],
};

export default ROCK_TUNNEL;
