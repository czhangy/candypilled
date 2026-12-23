import { threeIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const THREE_ISLAND: Location = {
    name: 'Three Island',
    map: threeIsland,
    mapAnchor: MapAnchor.Bottom,
};

export default THREE_ISLAND;
