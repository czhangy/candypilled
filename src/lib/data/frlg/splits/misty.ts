import CERULEAN_CITY from '@/lib/data/frlg/locations/cerulean-city';
import CERULEAN_GYM from '@/lib/data/frlg/locations/cerulean-gym';
import MT_MOON from '@/lib/data/frlg/locations/mt-moon';
import PEWTER_CITY from '@/lib/data/frlg/locations/pewter-city';
import ROUTE_3 from '@/lib/data/frlg/locations/route-3';
import ROUTE_4 from '@/lib/data/frlg/locations/route-4';
import ROUTE_24 from '@/lib/data/frlg/locations/route-24';
import ROUTE_25 from '@/lib/data/frlg/locations/route-25';
import { Split } from '@/lib/static/types';

const MISTY: Split = {
    name: 'Misty',
    locations: [
        PEWTER_CITY,
        ROUTE_3,
        ROUTE_4,
        MT_MOON,
        CERULEAN_CITY,
        ROUTE_24,
        ROUTE_25,
        CERULEAN_GYM,
    ],
    // FLAG_BADGE02_GET = SYS_FLAGS (0x800) + 0x21, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2081 },
};

export default MISTY;
