import { twoIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TWO_ISLAND: Location = {
    name: 'Two Island',
    map: twoIsland,
    mapAnchor: MapAnchor.Center,
};

export default TWO_ISLAND;
