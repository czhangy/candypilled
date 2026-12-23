import { bluesRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BLUES_ROOM: Location = {
    name: "Blue's Room",
    map: bluesRoom,
    mapAnchor: MapAnchor.Center,
};

export default BLUES_ROOM;
