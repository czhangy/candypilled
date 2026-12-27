import { brunosRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BRUNOS_ROOM: Location = {
    name: "Bruno's Room",
    map: brunosRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-bruno', x: 50.0, y: 38.92 }],
    transitions: [
        {
            height: 32,
            location: "Lorelei's Room",
            width: 32,
            x: 50.0,
            y: 92.61,
        },
        { height: 32, location: "Agatha's Room", width: 32, x: 50.0, y: 15.27 },
    ],
};

export default BRUNOS_ROOM;
