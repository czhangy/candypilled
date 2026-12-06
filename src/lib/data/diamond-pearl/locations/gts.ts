import { gts } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GTS: Location = {
    name: 'GTS',
    map: gts,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Jubilife City', width: 32, x: 50, y: 96.04 },
    ],
};

export default GTS;
