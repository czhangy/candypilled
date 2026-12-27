import { VANILLA_DATA_SOURCE } from '@/lib/data/data-sources';
import { BATTLE_ORDER } from '@/lib/data/frlg/battle-order';
import { BATTLES } from '@/lib/data/frlg/battles';
import { LOCATIONS } from '@/lib/data/frlg/locations';
import { MET_LOCATIONS } from '@/lib/data/frlg/met-locations';
import { FRLG_MOVE_AI } from '@/lib/data/frlg/move-ai';
import BLAINE from '@/lib/data/frlg/splits/blaine';
import BLUE from '@/lib/data/frlg/splits/blue';
import BROCK from '@/lib/data/frlg/splits/brock';
import ERIKA from '@/lib/data/frlg/splits/erika';
import GIOVANNI from '@/lib/data/frlg/splits/giovanni';
import KOGA from '@/lib/data/frlg/splits/koga';
import LT_SURGE from '@/lib/data/frlg/splits/lt-surge';
import MISTY from '@/lib/data/frlg/splits/misty';
import SABRINA from '@/lib/data/frlg/splits/sabrina';
import { BadgeAssetFolder, GameVersionGroup } from '@/lib/static/enums';
import { Game } from '@/lib/static/types';
import { ENCOUNTERS } from './encounters';

const LEAFGREEN: Game = {
    name: 'LeafGreen',
    logo: '/logos/leafgreen.png',
    generation: 3,
    version: GameVersionGroup.FireRedLeafGreen,
    dataSource: VANILLA_DATA_SOURCE,
    badgeAssetFolder: BadgeAssetFolder.FireRedLeafGreen,
    genders: {
        male: 'pkmn-trainer-red',
        female: 'pkmn-trainer-leaf',
    },
    locations: LOCATIONS,
    starters: ['bulbasaur', 'charmander', 'squirtle'],
    accentColor: '#9FDC00',
    encounters: ENCOUNTERS,
    battleOrder: BATTLE_ORDER,
    battles: BATTLES,
    moveAi: FRLG_MOVE_AI,
    resources: [
        {
            text: 'Switch-In AI',
            description: 'Gen 3 trainer switch-in AI documentation',
            url: 'https://docs.google.com/document/d/1-WMcLh7E5OBSCjl4fDTMdVD9-9xsLYCVk2RgI-atcUk/edit?tab=t.0',
        },
        {
            text: 'Catch Rate Calculator',
            description: 'DragonFlyCave Gen III/IV catch rate calculator',
            url: 'https://www.dragonflycave.com/calculators/gen-iii-iv-catch-rate/',
        },
    ],
    metLocationById: MET_LOCATIONS,
    wipeMessages: [
        'Back to Brock',
        'Pallet Town is calling',
        "It's Zarding time",
        'Squirtle Squad next?',
        'Just pick the frog',
    ],
    splits: [
        BROCK,
        MISTY,
        LT_SURGE,
        ERIKA,
        KOGA,
        SABRINA,
        BLAINE,
        GIOVANNI,
        BLUE,
    ],
};

export default LEAFGREEN;
