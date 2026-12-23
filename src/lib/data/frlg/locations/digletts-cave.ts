import {
    diglettsCaveB1f,
    diglettsCaveNorthEntrance,
    diglettsCaveSouthEntrance,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DIGLETTS_CAVE: Location = {
    name: "Diglett's Cave",
    subareas: [
        {
            name: 'B1F',
            encountersKey: 'digletts-cave-b1f',
            map: diglettsCaveB1f,
            mapAnchor: MapAnchor.BottomRight,
        },
        {
            name: 'North Entrance',
            map: diglettsCaveNorthEntrance,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'South Entrance',
            map: diglettsCaveSouthEntrance,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default DIGLETTS_CAVE;
