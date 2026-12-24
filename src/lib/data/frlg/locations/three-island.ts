import { threeIsland } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const THREE_ISLAND: Location = {
    name: 'Three Island',
    map: threeIsland,
    mapAnchor: MapAnchor.Bottom,
    battles: [
        {
            battleKey: 'biker-gang',
            customWidth: 67,
            customHeight: 57,
            x: 41.67,
            y: 58.13,
        },
    ],
};

export default THREE_ISLAND;
