import CINNABAR_ISLAND from '@/lib/data/frlg/locations/cinnabar-island';
import VIRIDIAN_GYM from '@/lib/data/frlg/locations/viridian-gym';
import { Split } from '@/lib/static/types';

const GIOVANNI: Split = {
    name: 'Giovanni',
    locations: [CINNABAR_ISLAND, VIRIDIAN_GYM],
    // FLAG_BADGE08_GET = SYS_FLAGS (0x800) + 0x27, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2087 },
};

export default GIOVANNI;
