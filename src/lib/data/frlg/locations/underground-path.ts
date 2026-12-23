import {
    undergroundPathEastWestTunnel,
    undergroundPathNorthSouthTunnel,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const UNDERGROUND_PATH: Location = {
    name: 'Underground Path',
    subareas: [
        {
            name: 'East-West Tunnel',
            map: undergroundPathEastWestTunnel,
            mapAnchor: MapAnchor.Left,
        },
        {
            name: 'North-South Tunnel',
            encountersKey: 'underground-path-north-south-tunnel',
            map: undergroundPathNorthSouthTunnel,
            mapAnchor: MapAnchor.Top,
        },
    ],
};

export default UNDERGROUND_PATH;
