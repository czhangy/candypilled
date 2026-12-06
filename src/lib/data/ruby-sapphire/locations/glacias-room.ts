import { pokemonLeagueGlaciasRoom } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GLACIAS_ROOM: Location = {
    name: "Glacia's Room",
    map: pokemonLeagueGlaciasRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-glacia', x: 50, y: 38.17 }],
    transitions: [
        { height: 32, location: "Drake's Room", width: 32, x: 50, y: 16.07 },
        { height: 32, location: "Phoebe's Room", width: 32, x: 50, y: 92.86 },
    ],
};

export default GLACIAS_ROOM;
