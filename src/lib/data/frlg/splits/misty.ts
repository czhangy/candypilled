import { Split } from '@/lib/static/types';

const MISTY: Split = {
    name: 'Misty',
    locations: [],
    // FLAG_BADGE02_GET = SYS_FLAGS (0x800) + 0x21, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2081 },
};

export default MISTY;
