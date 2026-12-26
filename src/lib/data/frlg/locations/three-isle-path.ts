import { threeIslePath } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const THREE_ISLE_PATH: Location = {
    name: 'Three Isle Path',
    map: threeIslePath,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Three Isle Port',
            width: 32,
            x: 35.0,
            y: 75.0,
        },
    ],
};

export default THREE_ISLE_PATH;
