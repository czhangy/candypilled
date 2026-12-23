import { oneIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ONE_ISLAND: Location = {
    name: 'One Island',
    encountersKey: 'one-island',
    map: oneIsland,
    mapAnchor: MapAnchor.Center,
};

export default ONE_ISLAND;
