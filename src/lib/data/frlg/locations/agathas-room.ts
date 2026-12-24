import { agathasRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const AGATHAS_ROOM: Location = {
    name: "Agatha's Room",
    map: agathasRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-agatha', x: 50.0, y: 38.92 }],
};

export default AGATHAS_ROOM;
