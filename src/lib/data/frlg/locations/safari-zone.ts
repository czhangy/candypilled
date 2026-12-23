import {
    safariZoneCenter,
    safariZoneEast,
    safariZoneNorth,
    safariZoneWest,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFARI_ZONE: Location = {
    name: 'Safari Zone',
    subareas: [
        {
            name: 'Center',
            encountersKey: 'safari-zone-center',
            map: safariZoneCenter,
            mapAnchor: MapAnchor.Bottom,
        },
        {
            name: 'East',
            encountersKey: 'safari-zone-east',
            map: safariZoneEast,
            mapAnchor: MapAnchor.Left,
        },
        {
            name: 'North',
            encountersKey: 'safari-zone-north',
            map: safariZoneNorth,
            mapAnchor: MapAnchor.BottomLeft,
        },
        {
            name: 'West',
            encountersKey: 'safari-zone-west',
            map: safariZoneWest,
            mapAnchor: MapAnchor.Top,
        },
    ],
};

export default SAFARI_ZONE;
