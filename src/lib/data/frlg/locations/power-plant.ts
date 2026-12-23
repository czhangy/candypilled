import { powerPlant } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POWER_PLANT: Location = {
    name: 'Power Plant',
    encountersKey: 'power-plant',
    map: powerPlant,
    mapAnchor: MapAnchor.Bottom,
};

export default POWER_PLANT;
