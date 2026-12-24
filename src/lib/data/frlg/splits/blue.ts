import { Split } from '@/lib/static/types';

const BLUE: Split = {
    name: 'Blue',
    locations: [],
    // Champion split: resolves against FLAG_SYS_GAME_CLEAR, set on entering
    // the Hall of Fame.
    saveCondition: { type: 'gameClear' },
};

export default BLUE;
