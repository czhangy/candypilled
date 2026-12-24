import { Split } from '@/lib/static/types';

const BLAINE: Split = {
    name: 'Blaine',
    locations: [],
    // FLAG_BADGE07_GET = SYS_FLAGS (0x800) + 0x26, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2086 },
};

export default BLAINE;
