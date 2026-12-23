import { loreleisRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LORELEIS_ROOM: Location = {
    name: "Lorelei's Room",
    map: loreleisRoom,
    mapAnchor: MapAnchor.Center,
};

export default LORELEIS_ROOM;
