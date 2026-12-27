import FUCHSIA_CITY from '@/lib/data/frlg/locations/fuchsia-city';
import SAFFRON_CITY from '@/lib/data/frlg/locations/saffron-city';
import SAFFRON_GYM from '@/lib/data/frlg/locations/saffron-gym';
import SILPH_CO from '@/lib/data/frlg/locations/silph-co';
import { Split } from '@/lib/static/types';

const SABRINA: Split = {
    name: 'Sabrina',
    locations: [FUCHSIA_CITY, SAFFRON_CITY, SILPH_CO, SAFFRON_GYM],
    // FLAG_BADGE06_GET = SYS_FLAGS (0x800) + 0x25, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2085 },
};

export default SABRINA;
