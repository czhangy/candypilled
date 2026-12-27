import AGATHAS_ROOM from '@/lib/data/frlg/locations/agathas-room';
import BLUES_ROOM from '@/lib/data/frlg/locations/blues-room';
import BRUNOS_ROOM from '@/lib/data/frlg/locations/brunos-room';
import INDIGO_PLATEAU from '@/lib/data/frlg/locations/indigo-plateau';
import LANCES_ROOM from '@/lib/data/frlg/locations/lances-room';
import LORELEIS_ROOM from '@/lib/data/frlg/locations/loreleis-room';
import ROUTE_22 from '@/lib/data/frlg/locations/route-22';
import ROUTE_23 from '@/lib/data/frlg/locations/route-23';
import VICTORY_ROAD from '@/lib/data/frlg/locations/victory-road';
import VIRIDIAN_CITY from '@/lib/data/frlg/locations/viridian-city';
import { Split } from '@/lib/static/types';

const BLUE: Split = {
    name: 'Blue',
    locations: [
        VIRIDIAN_CITY,
        ROUTE_22,
        ROUTE_23,
        VICTORY_ROAD,
        INDIGO_PLATEAU,
        LORELEIS_ROOM,
        BRUNOS_ROOM,
        AGATHAS_ROOM,
        LANCES_ROOM,
        BLUES_ROOM,
    ],
    // Champion split: resolves against FLAG_SYS_GAME_CLEAR, set on entering
    // the Hall of Fame.
    saveCondition: { type: 'gameClear' },
};

export default BLUE;
