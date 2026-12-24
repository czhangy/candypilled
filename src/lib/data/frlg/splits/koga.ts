import { Split } from '@/lib/static/types';

const KOGA: Split = {
    name: 'Koga',
    locations: [],
    // FLAG_BADGE05_GET = SYS_FLAGS (0x800) + 0x24, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2084 },
};

export default KOGA;
