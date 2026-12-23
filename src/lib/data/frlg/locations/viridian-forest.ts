import { viridianForest } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VIRIDIAN_FOREST: Location = {
    name: 'Viridian Forest',
    encountersKey: 'viridian-forest',
    map: viridianForest,
    mapAnchor: MapAnchor.Bottom,
};

export default VIRIDIAN_FOREST;
