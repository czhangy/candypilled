import { Split } from '@/lib/static/types';

const ERIKA: Split = {
    name: 'Erika',
    locations: [],
    // FLAG_BADGE04_GET = SYS_FLAGS (0x800) + 0x23, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2083 },
};

export default ERIKA;
