import { cinnabarIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CINNABAR_ISLAND: Location = {
    name: 'Cinnabar Island',
    encountersKey: 'cinnabar-island',
    map: cinnabarIsland,
    mapAnchor: MapAnchor.Center,
};

export default CINNABAR_ISLAND;
