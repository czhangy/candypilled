import { threeIslePort } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const THREE_ISLE_PORT: Location = {
    name: 'Three Isle Port',
    map: threeIslePort,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Three Island',
            width: 384,
            x: 50.0,
            y: -3.12,
        },
        {
            height: 32,
            location: 'Three Isle Path',
            width: 32,
            x: 68.75,
            y: 22.5,
        },
    ],
};

export default THREE_ISLE_PORT;
