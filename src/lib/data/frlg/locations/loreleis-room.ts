import { loreleisRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LORELEIS_ROOM: Location = {
    name: "Lorelei's Room",
    map: loreleisRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-lorelei', x: 50.0, y: 38.92 }],
};

export default LORELEIS_ROOM;
