import { berryForest } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BERRY_FOREST: Location = {
    name: 'Berry Forest',
    encountersKey: 'three-island-berry-forest',
    map: berryForest,
    mapAnchor: MapAnchor.BottomRight,
};

export default BERRY_FOREST;
