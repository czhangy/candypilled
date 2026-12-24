import { Split } from '@/lib/static/types';

const LT_SURGE: Split = {
    name: 'Lt. Surge',
    locations: [],
    // FLAG_BADGE03_GET = SYS_FLAGS (0x800) + 0x22, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2082 },
};

export default LT_SURGE;
