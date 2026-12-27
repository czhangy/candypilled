import { lancesRoom } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LANCES_ROOM: Location = {
    name: "Lance's Room",
    map: lancesRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-lance', x: 24.07, y: 23.87 }],
    transitions: [
        {
            height: 32,
            location: "Agatha's Room",
            width: 32,
            x: 87.04,
            y: 49.24,
        },
        { height: 32, location: "Blue's Room", width: 32, x: 24.07, y: 9.37 },
    ],
};

export default LANCES_ROOM;
