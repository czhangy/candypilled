import { sunyshoreMarket } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SUNYSHORE_MARKET: Location = {
    name: 'Sunyshore Market',
    map: sunyshoreMarket,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Sunyshore City',
            width: 32,
            x: 50.0,
            y: 95.29,
        },
    ],
};

export default SUNYSHORE_MARKET;
