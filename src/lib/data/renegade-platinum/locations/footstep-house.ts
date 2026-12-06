import { footstepHouse } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FOOTSTEP_HOUSE: Location = {
    name: 'Footstep House',
    map: footstepHouse,
    mapAnchor: MapAnchor.Center,
    transitions: [
        { height: 32, location: 'Route 213', width: 32, x: 38.89, y: 91.59 },
    ],
};

export default FOOTSTEP_HOUSE;
