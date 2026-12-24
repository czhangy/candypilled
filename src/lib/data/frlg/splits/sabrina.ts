import { Split } from '@/lib/static/types';

const SABRINA: Split = {
    name: 'Sabrina',
    locations: [],
    // FLAG_BADGE06_GET = SYS_FLAGS (0x800) + 0x25, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2085 },
};

export default SABRINA;
