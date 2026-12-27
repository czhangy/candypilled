import CINNABAR_GYM from '@/lib/data/frlg/locations/cinnabar-gym';
import CINNABAR_ISLAND from '@/lib/data/frlg/locations/cinnabar-island';
import POKEMON_MANSION from '@/lib/data/frlg/locations/pokemon-mansion';
import SAFFRON_CITY from '@/lib/data/frlg/locations/saffron-city';
import { Split } from '@/lib/static/types';

const BLAINE: Split = {
    name: 'Blaine',
    locations: [SAFFRON_CITY, CINNABAR_ISLAND, POKEMON_MANSION, CINNABAR_GYM],
    // FLAG_BADGE07_GET = SYS_FLAGS (0x800) + 0x26, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2086 },
};

export default BLAINE;
