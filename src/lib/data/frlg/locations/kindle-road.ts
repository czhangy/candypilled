import { kindleRoad } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const KINDLE_ROAD: Location = {
    name: 'Kindle Road',
    encountersKey: 'one-island-kindle-road',
    map: kindleRoad,
    mapAnchor: MapAnchor.Bottom,
};

export default KINDLE_ROAD;
