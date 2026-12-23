import PALLET_TOWN from '@/lib/data/frlg/locations/pallet-town';
import { Split } from '@/lib/static/types';

const BROCK: Split = {
    name: 'Brock',
    locations: [PALLET_TOWN],
    // FLAG_BADGE01_GET = SYS_FLAGS (0x800) + 0x20, per pokefirered's
    // include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2080 },
};

export default BROCK;
