import { pokemonLeagueDrakesRoom } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DRAKES_ROOM: Location = {
    name: "Drake's Room",
    map: pokemonLeagueDrakesRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-drake', x: 50, y: 38.17 }],
    transitions: [
        { height: 32, location: "Steven's Room", width: 32, x: 50, y: 16.07 },
        { height: 32, location: "Glacia's Room", width: 32, x: 50, y: 92.86 },
    ],
};

export default DRAKES_ROOM;
