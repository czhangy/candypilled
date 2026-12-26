import CERULEAN_CITY from '@/lib/data/frlg/locations/cerulean-city';
import ROUTE_5 from '@/lib/data/frlg/locations/route-5';
import ROUTE_6 from '@/lib/data/frlg/locations/route-6';
import SS_ANNE from '@/lib/data/frlg/locations/ss-anne';
import UNDERGROUND_PATH from '@/lib/data/frlg/locations/underground-path';
import VERMILION_CITY from '@/lib/data/frlg/locations/vermilion-city';
import VERMILION_GYM from '@/lib/data/frlg/locations/vermilion-gym';
import { Split } from '@/lib/static/types';

const LT_SURGE: Split = {
    name: 'Lt. Surge',
    locations: [
        CERULEAN_CITY,
        ROUTE_5,
        UNDERGROUND_PATH,
        ROUTE_6,
        VERMILION_CITY,
        SS_ANNE,
        VERMILION_GYM,
    ],
    // FLAG_BADGE03_GET = SYS_FLAGS (0x800) + 0x22, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2082 },
};

export default LT_SURGE;
