import PALLET_TOWN from '@/lib/data/frlg/locations/pallet-town';
import PEWTER_CITY from '@/lib/data/frlg/locations/pewter-city';
import PEWTER_GYM from '@/lib/data/frlg/locations/pewter-gym';
import ROUTE_1 from '@/lib/data/frlg/locations/route-1';
import ROUTE_2 from '@/lib/data/frlg/locations/route-2';
import VIRIDIAN_CITY from '@/lib/data/frlg/locations/viridian-city';
import VIRIDIAN_FOREST from '@/lib/data/frlg/locations/viridian-forest';
import { Split } from '@/lib/static/types';

const BROCK: Split = {
    name: 'Brock',
    locations: [
        PALLET_TOWN,
        ROUTE_1,
        VIRIDIAN_CITY,
        ROUTE_2,
        VIRIDIAN_FOREST,
        PEWTER_CITY,
        PEWTER_GYM,
    ],
    // FLAG_BADGE01_GET = SYS_FLAGS (0x800) + 0x20, per pokefirered's
    // include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2080 },
};

export default BROCK;
