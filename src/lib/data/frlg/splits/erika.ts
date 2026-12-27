import CELADON_CITY from '@/lib/data/frlg/locations/celadon-city';
import CELADON_GYM from '@/lib/data/frlg/locations/celadon-gym';
import LAVENDER_TOWN from '@/lib/data/frlg/locations/lavender-town';
import ROCK_TUNNEL from '@/lib/data/frlg/locations/rock-tunnel';
import ROUTE_7 from '@/lib/data/frlg/locations/route-7';
import ROUTE_8 from '@/lib/data/frlg/locations/route-8';
import ROUTE_9 from '@/lib/data/frlg/locations/route-9';
import ROUTE_10 from '@/lib/data/frlg/locations/route-10';
import UNDERGROUND_PATH from '@/lib/data/frlg/locations/underground-path';
import VERMILION_CITY from '@/lib/data/frlg/locations/vermilion-city';
import { Split } from '@/lib/static/types';

const ERIKA: Split = {
    name: 'Erika',
    locations: [
        VERMILION_CITY,
        ROUTE_9,
        ROUTE_10,
        ROCK_TUNNEL,
        LAVENDER_TOWN,
        ROUTE_8,
        UNDERGROUND_PATH,
        ROUTE_7,
        CELADON_CITY,
        CELADON_GYM,
    ],
    // FLAG_BADGE04_GET = SYS_FLAGS (0x800) + 0x23, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2083 },
};

export default ERIKA;
