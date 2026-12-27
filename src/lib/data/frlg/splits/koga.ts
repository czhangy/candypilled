import CELADON_CITY from '@/lib/data/frlg/locations/celadon-city';
import FUCHSIA_CITY from '@/lib/data/frlg/locations/fuchsia-city';
import FUCHSIA_GYM from '@/lib/data/frlg/locations/fuchsia-gym';
import POKEMON_TOWER from '@/lib/data/frlg/locations/pokemon-tower';
import ROCKET_HIDEOUT from '@/lib/data/frlg/locations/rocket-hideout';
import { Split } from '@/lib/static/types';

const KOGA: Split = {
    name: 'Koga',
    locations: [
        CELADON_CITY,
        ROCKET_HIDEOUT,
        POKEMON_TOWER,
        FUCHSIA_CITY,
        FUCHSIA_GYM,
    ],
    // FLAG_BADGE05_GET = SYS_FLAGS (0x800) + 0x24, per
    // pokefirered's include/constants/flags.h.
    saveCondition: { type: 'badge', bit: 2084 },
};

export default KOGA;
