import { vistaLighthouse } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VISTA_LIGHTHOUSE: Location = {
    name: 'Vista Lighthouse',
    map: vistaLighthouse,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Sunyshore City',
            width: 32,
            x: 49.43,
            y: 76.13,
        },
    ],
};

export default VISTA_LIGHTHOUSE;
