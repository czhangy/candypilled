import { ITEMS } from '@/lib/data/items';
import { MOVES } from '@/lib/data/moves';
import { POKEMON } from '@/lib/data/pokemon';
import { ITEMS as RENEGADE_PLATINUM_ITEMS } from '@/lib/data/renegade-platinum/items';
import {
    MOVE_OVERRIDES,
    MOVES as RENEGADE_PLATINUM_MOVES,
} from '@/lib/data/renegade-platinum/moves';
import {
    POKEMON_OVERRIDES,
    POKEMON as RENEGADE_PLATINUM_POKEMON,
} from '@/lib/data/renegade-platinum/pokemon';
import { GameDataSource } from '@/lib/static/types';

/** The shared vanilla Pokémon/move/item dataset used by every unmodified game. */
export const VANILLA_DATA_SOURCE: GameDataSource = {
    pokemon: POKEMON,
    moves: MOVES,
    items: ITEMS,
    usesGen6TypeChart: false,
};

/** Renegade Platinum's Pokémon/move/item dataset: vanilla Platinum patched by this hack's own sparse diffs. */
export const RENEGADE_PLATINUM_DATA_SOURCE: GameDataSource = {
    pokemon: RENEGADE_PLATINUM_POKEMON,
    moves: RENEGADE_PLATINUM_MOVES,
    items: RENEGADE_PLATINUM_ITEMS,
    usesGen6TypeChart: true,
    overrides: {
        pokemon: POKEMON_OVERRIDES,
        moves: MOVE_OVERRIDES,
    },
};
