import { luciansRoom } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LUCIANS_ROOM: Location = {
    name: "Lucian's Room",
    map: luciansRoom,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'elite-four-lucian',
            x: 50.1,
            y: 28.49,
        },
    ],
    transitions: [
        { height: 32, location: "Cynthia's Room", width: 32, x: 49.81, y: 6.4 },
        { height: 32, location: "Flint's Room", width: 32, x: 49.81, y: 96.51 },
    ],
};

export default LUCIANS_ROOM;
