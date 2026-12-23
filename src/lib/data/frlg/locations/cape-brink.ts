import { capeBrink } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CAPE_BRINK: Location = {
    name: 'Cape Brink',
    encountersKey: 'two-island-cape-brink',
    map: capeBrink,
    mapAnchor: MapAnchor.Bottom,
};

export default CAPE_BRINK;
