import { lancesRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LANCES_ROOM: Location = {
    name: "Lance's Room",
    map: lancesRoom,
    mapAnchor: MapAnchor.Center,
};

export default LANCES_ROOM;
