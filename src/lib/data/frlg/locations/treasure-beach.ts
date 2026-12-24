import { treasureBeach } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TREASURE_BEACH: Location = {
    name: 'Treasure Beach',
    encountersKey: 'one-island-treasure-beach',
    map: treasureBeach,
    mapAnchor: MapAnchor.Top,
    battles: [{ battleKey: 'swimmer-f-amara', x: 35.42, y: 28.12 }],
};

export default TREASURE_BEACH;
