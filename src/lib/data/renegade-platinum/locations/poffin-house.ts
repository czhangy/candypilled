import { poffinHouse } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POFFIN_HOUSE: Location = {
    name: 'Poffin House',
    map: poffinHouse,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Hearthome City',
            subarea: 'City',
            width: 32,
            x: 50,
            y: 95.7,
        },
    ],
};

export default POFFIN_HOUSE;
