import { emberSpa } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const EMBER_SPA: Location = {
    name: 'Ember Spa',
    map: emberSpa,
    mapAnchor: MapAnchor.Bottom,
};

export default EMBER_SPA;
