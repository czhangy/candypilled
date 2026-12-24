import { bluesRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BLUES_ROOM: Location = {
    name: "Blue's Room",
    map: bluesRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'champion-blue', x: 50.0, y: 41.25 }],
};

export default BLUES_ROOM;
