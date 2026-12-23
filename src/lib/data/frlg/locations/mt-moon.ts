import { mtMoon1f, mtMoonB1f, mtMoonB2f } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MT_MOON: Location = {
    name: 'Mt. Moon',
    subareas: [
        {
            name: '1F',
            encountersKey: 'mt-moon-1f',
            map: mtMoon1f,
            mapAnchor: MapAnchor.Bottom,
        },
        {
            name: 'B1F',
            encountersKey: 'mt-moon-b1f',
            map: mtMoonB1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B2F',
            encountersKey: 'mt-moon-b2f',
            map: mtMoonB2f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default MT_MOON;
