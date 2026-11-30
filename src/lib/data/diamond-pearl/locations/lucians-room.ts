import { luciansRoom } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LUCIANS_ROOM: Location = {
    name: "Lucian's Room",
    map: luciansRoom,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'elite-four-lucian',
            x: 49.9,
            y: 28.49,
        },
    ],
    transitions: [
        {
            height: 32,
            location: "Cynthia's Room",
            width: 32,
            x: 49.81,
            y: 5.23,
        },
        { height: 32, location: "Flint's Room", width: 32, x: 49.81, y: 96.51 },
    ],
};

export default LUCIANS_ROOM;
