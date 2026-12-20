import { useEffect, useMemo, useReducer, useState } from 'react';
import Subtabs from '@/components/common/Subtabs/Subtabs';
import BattleCard from '@/components/run/BattleCard/BattleCard';
import {
    MAX_IV,
    MAX_LEVEL,
    MIN_IV,
    MIN_LEVEL,
    MOVE_SLOT_COUNT,
} from '@/lib/static/constants';
import { Nature, PokemonStatus } from '@/lib/static/enums';
import {
    CalcActiveMove,
    CalcField,
    CalcFieldState,
    CalcPokemonInput,
    CalcSideConditions,
    DropdownOption,
    Game,
    Run,
    SpeedComparison,
    StatValues,
} from '@/lib/static/types';
import AbilityHelpers from '@/lib/utils/AbilityHelpers';
import BattleHelpers from '@/lib/utils/BattleHelpers';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import MoveHelpers from '@/lib/utils/MoveHelpers';
import PokemonHelpers from '@/lib/utils/PokemonHelpers';
import RunHelpers from '@/lib/utils/RunHelpers';
import StatHelpers from '@/lib/utils/StatHelpers';
import AiMoveModal from './AiMoveModal/AiMoveModal';
import BoxSelectPanel from './BoxSelectPanel/BoxSelectPanel';
import styles from './CalcTab.module.scss';
import DamageResultsPanel from './DamageResultsPanel/DamageResultsPanel';
import FieldEffectsPanel from './FieldEffectsPanel/FieldEffectsPanel';
import LineBuilder from './LineBuilder/LineBuilder';
import PokemonPanel from './PokemonPanel/PokemonPanel';
import TagTeamSelectPanel from './TagTeamSelectPanel/TagTeamSelectPanel';
import TeamSelectPanel from './TeamSelectPanel/TeamSelectPanel';

type CalcTabProps = {
    game: Game;
    onSelectBattle: (battleKey: string) => void;
    onSelectSpecies: (slug: string) => void;
    run: Run;
    selectedBattle?: string;
};

const CalcTab: React.FC<CalcTabProps> = ({
    game,
    onSelectBattle,
    onSelectSpecies,
    run,
    selectedBattle,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const SUBTABS = [
        { id: 'calculator', label: 'Calculator' },
        { id: 'planner', label: 'Planner' },
    ];

    type AttackerState = {
        abilityName: string;
        boosts: Record<Exclude<keyof StatValues, 'hp'>, number>;
        evs: StatValues;
        gender?: 'male' | 'female';
        heldItem: string;
        currentHp: number | undefined;
        ivs: StatValues;
        level: number;
        moves: string[];
        nature: Nature;
        speciesSlug: string;
        status: string;
    };

    type AttackerAction =
        | {
              type: 'LOAD';
              abilityName: string;
              evs: StatValues;
              gender?: 'male' | 'female';
              heldItem: string;
              ivs: StatValues;
              level: number;
              moves: string[];
              nature: Nature;
              speciesSlug: string;
          }
        | { type: 'CLEAR' }
        | { type: 'SET_ABILITY'; abilityName: string }
        | { type: 'SET_GENDER'; gender: 'male' | 'female' }
        | { type: 'SET_HELD_ITEM'; heldItem: string }
        | { type: 'SET_CURRENT_HP'; currentHp: number }
        | { type: 'SET_NATURE'; nature: Nature }
        | { type: 'SET_LEVEL'; level: number }
        | { type: 'SET_IV'; stat: keyof StatValues; value: number }
        | {
              type: 'SET_BOOST';
              stat: Exclude<keyof StatValues, 'hp'>;
              value: number;
          }
        | { type: 'SET_STATUS'; status: string }
        | { type: 'SET_MOVE'; index: number; value: string }
        | {
              type: 'SET_SPECIES';
              abilityName: string;
              gender?: 'male' | 'female';
              moves: string[];
              speciesSlug: string;
          };

    type DefenderState = {
        abilityName: string;
        boosts: Record<Exclude<keyof StatValues, 'hp'>, number>;
        evs: StatValues;
        gender?: 'male' | 'female';
        heldItem: string;
        currentHp: number | undefined;
        ivs: StatValues;
        level: number;
        moves: string[];
        nature: Nature;
        speciesSlug: string;
        status: string;
    };

    type DefenderAction =
        | { type: 'RESET' }
        | {
              type: 'LOAD';
              abilityName: string;
              evs: StatValues;
              gender?: 'male' | 'female';
              heldItem: string;
              ivs: StatValues;
              level: number;
              moves: string[];
              nature: Nature;
              speciesSlug: string;
          }
        | { type: 'SET_ABILITY'; abilityName: string }
        | { type: 'SET_GENDER'; gender: 'male' | 'female' }
        | { type: 'SET_HELD_ITEM'; heldItem: string }
        | { type: 'SET_CURRENT_HP'; currentHp: number }
        | {
              type: 'SET_BOOST';
              stat: Exclude<keyof StatValues, 'hp'>;
              value: number;
          }
        | { type: 'SET_IV'; stat: keyof StatValues; value: number }
        | { type: 'SET_LEVEL'; level: number }
        | { type: 'SET_MOVE'; index: number; value: string }
        | { type: 'SET_NATURE'; nature: Nature }
        | { type: 'SET_STATUS'; status: string }
        | {
              type: 'SET_SPECIES';
              abilityName: string;
              gender?: 'male' | 'female';
              moves: string[];
              speciesSlug: string;
          };

    // -------------------------------------------------------------------------
    // COMPUTATIONS
    // -------------------------------------------------------------------------

    // The first trainer in game order, defaulted to whenever no battle has
    // been explicitly selected yet.
    const getFirstBattleKey = (): string | undefined => {
        const firstBattle = BattleHelpers.getAllBattles(game, run.gender)[0];
        return firstBattle
            ? BattleHelpers.getBattleKey(firstBattle)
            : undefined;
    };

    // The first living Pokémon in box order, defaulted to on load.
    const getFirstLivingLocation = (): string => {
        const firstLiving = run.caughtPokemon.find(
            (pokemon) => pokemon.status === PokemonStatus.Alive
        );
        return firstLiving?.location ?? '';
    };

    const getBlankBoosts = (): Record<
        Exclude<keyof StatValues, 'hp'>,
        number
    > => ({ atk: 0, def: 0, spa: 0, spd: 0, spe: 0 });

    const getBlankSideConditions = (): CalcSideConditions => ({
        cannonade: false,
        isAuroraVeil: false,
        isBattery: false,
        isFlowerGift: false,
        isForesight: false,
        isFriendGuard: false,
        isHelpingHand: false,
        isLightScreen: false,
        isPowerSpot: false,
        isPowerTrick: false,
        isProtected: false,
        isReflect: false,
        isSaltCured: false,
        isSeeded: false,
        isSR: false,
        isSteelySpirit: false,
        isSwitching: false,
        isTailwind: false,
        spikes: 0,
        steelsurge: false,
        vinelash: false,
        volcalith: false,
        wildfire: false,
    });

    const getBlankFieldState = (): CalcFieldState => ({
        isAuraBreak: false,
        isBeadsOfRuin: false,
        isCrit: false,
        isDarkAura: false,
        isFairyAura: false,
        isGravity: false,
        isMagicRoom: false,
        isSwordOfRuin: false,
        isTabletsOfRuin: false,
        isVesselOfRuin: false,
        isWonderRoom: false,
        playerSide: getBlankSideConditions(),
        terrain: '',
        trainerSide: getBlankSideConditions(),
        weather: '',
    });

    // The default gender to assign a newly-picked species: undefined for a
    // genderless species, its fixed gender if it only has one, or 'male'
    // (arbitrarily) for a species that can be either.
    const getSpeciesDefaultGender = (
        slug: string
    ): 'male' | 'female' | undefined => {
        if (PokemonHelpers.isGenderless(game.dataSource, slug))
            return undefined;
        return PokemonHelpers.getFixedGender(game.dataSource, slug) ?? 'male';
    };

    const padMoves = (moves: string[]): string[] =>
        Array.from(
            { length: MOVE_SLOT_COUNT },
            (_, index) => moves[index] ?? ''
        );

    const getBlankAttackerState = (): AttackerState => ({
        abilityName: '',
        boosts: getBlankBoosts(),
        evs: StatHelpers.normalizeStats(undefined, 0),
        heldItem: '',
        currentHp: undefined,
        ivs: StatHelpers.normalizeStats(undefined, MAX_IV),
        level: MIN_LEVEL,
        moves: padMoves([]),
        nature: Object.values(Nature)[0],
        speciesSlug: '',
        status: '',
    });

    const attackerReducer = (
        state: AttackerState,
        action: AttackerAction
    ): AttackerState => {
        switch (action.type) {
            case 'LOAD':
                return {
                    abilityName: action.abilityName,
                    boosts: getBlankBoosts(),
                    evs: action.evs,
                    gender: action.gender,
                    heldItem: action.heldItem,
                    currentHp: undefined,
                    ivs: action.ivs,
                    level: action.level,
                    moves: action.moves,
                    nature: action.nature,
                    speciesSlug: action.speciesSlug,
                    status: '',
                };
            case 'CLEAR':
                return getBlankAttackerState();
            case 'SET_ABILITY':
                return { ...state, abilityName: action.abilityName };
            case 'SET_GENDER':
                return { ...state, gender: action.gender };
            case 'SET_HELD_ITEM':
                return { ...state, heldItem: action.heldItem };
            case 'SET_CURRENT_HP':
                return { ...state, currentHp: action.currentHp };
            case 'SET_NATURE':
                return { ...state, nature: action.nature };
            case 'SET_LEVEL':
                return { ...state, level: action.level };
            case 'SET_IV':
                return {
                    ...state,
                    ivs: { ...state.ivs, [action.stat]: action.value },
                };
            case 'SET_BOOST':
                return {
                    ...state,
                    boosts: { ...state.boosts, [action.stat]: action.value },
                };
            case 'SET_STATUS':
                return { ...state, status: action.status };
            case 'SET_MOVE':
                return {
                    ...state,
                    moves: state.moves.map((move, index) =>
                        index === action.index ? action.value : move
                    ),
                };
            case 'SET_SPECIES':
                return {
                    ...state,
                    abilityName: action.abilityName,
                    evs: StatHelpers.normalizeStats(undefined, 0),
                    gender: action.gender,
                    heldItem: '',
                    ivs: StatHelpers.normalizeStats(undefined, MAX_IV),
                    moves: action.moves,
                    nature: Nature.Adamant,
                    speciesSlug: action.speciesSlug,
                };
        }
    };

    const getBlankDefenderState = (): DefenderState => ({
        abilityName: '',
        boosts: getBlankBoosts(),
        evs: StatHelpers.normalizeStats(undefined, 0),
        heldItem: '',
        currentHp: undefined,
        ivs: StatHelpers.normalizeStats(undefined, MAX_IV),
        level: MIN_LEVEL,
        moves: padMoves([]),
        nature: Object.values(Nature)[0],
        speciesSlug: '',
        status: '',
    });

    const defenderReducer = (
        state: DefenderState,
        action: DefenderAction
    ): DefenderState => {
        switch (action.type) {
            case 'RESET':
                return getBlankDefenderState();
            case 'LOAD':
                return {
                    ...getBlankDefenderState(),
                    abilityName: action.abilityName,
                    evs: action.evs,
                    gender: action.gender,
                    heldItem: action.heldItem,
                    ivs: action.ivs,
                    level: action.level,
                    moves: action.moves,
                    nature: action.nature,
                    speciesSlug: action.speciesSlug,
                };
            case 'SET_ABILITY':
                return { ...state, abilityName: action.abilityName };
            case 'SET_GENDER':
                return { ...state, gender: action.gender };
            case 'SET_HELD_ITEM':
                return { ...state, heldItem: action.heldItem };
            case 'SET_CURRENT_HP':
                return { ...state, currentHp: action.currentHp };
            case 'SET_BOOST':
                return {
                    ...state,
                    boosts: { ...state.boosts, [action.stat]: action.value },
                };
            case 'SET_IV':
                return {
                    ...state,
                    ivs: { ...state.ivs, [action.stat]: action.value },
                };
            case 'SET_LEVEL':
                return { ...state, level: action.level };
            case 'SET_MOVE':
                return {
                    ...state,
                    moves: state.moves.map((move, index) =>
                        index === action.index ? action.value : move
                    ),
                };
            case 'SET_NATURE':
                return { ...state, nature: action.nature };
            case 'SET_STATUS':
                return { ...state, status: action.status };
            case 'SET_SPECIES':
                return {
                    ...state,
                    abilityName: action.abilityName,
                    evs: StatHelpers.normalizeStats(undefined, 0),
                    gender: action.gender,
                    heldItem: '',
                    ivs: StatHelpers.normalizeStats(undefined, MAX_IV),
                    moves: action.moves,
                    nature: Nature.Adamant,
                    speciesSlug: action.speciesSlug,
                };
        }
    };

    // -------------------------------------------------------------------------
    // HOOKS
    // -------------------------------------------------------------------------

    const [attacker, dispatchAttacker] = useReducer(
        attackerReducer,
        undefined,
        getBlankAttackerState
    );
    const [defender, dispatchDefender] = useReducer(
        defenderReducer,
        undefined,
        getBlankDefenderState
    );

    const tagPartnerOptions = useMemo<DropdownOption[]>(
        () =>
            BattleHelpers.getAllTagPartners(game, run.gender).map((entry) => ({
                label: entry.label,
                value: entry.battleKey,
            })),
        [game, run.gender]
    );

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [selectedLocation, setSelectedLocation] = useState(
        getFirstLivingLocation
    );
    const [selectedTagPartner, setSelectedTagPartner] = useState<
        string | undefined
    >(undefined);
    const [selectedTagMemberIndex, setSelectedTagMemberIndex] = useState<
        string | undefined
    >(undefined);
    const [selectedMemberIndex, setSelectedMemberIndex] = useState('0');
    const [prevSelectedBattle, setPrevSelectedBattle] = useState(
        () => selectedBattle ?? getFirstBattleKey()
    );
    const [field, setField] = useState(getBlankFieldState);
    const [subtab, setSubtab] = useState('calculator');
    const [activeMove, setActiveMove] = useState<CalcActiveMove>({
        index: 0,
        side: 'attacker',
    });
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    // Falls back to the first trainer whenever the URL hasn't recorded an
    // explicit selection yet.
    const effectiveSelectedBattle = selectedBattle ?? getFirstBattleKey();

    // React docs' "adjusting state when a prop changes" pattern — resets the
    // team-member selection to the first team member during render (no
    // effect) whenever the selected trainer changes, since a member index
    // from the previous trainer's team doesn't apply to the newly selected
    // one.
    if (effectiveSelectedBattle !== prevSelectedBattle) {
        setPrevSelectedBattle(effectiveSelectedBattle);
        setSelectedMemberIndex('0');
    }

    const battleCardBattle = BattleHelpers.getAllBattles(game, run.gender).find(
        (battle) =>
            BattleHelpers.getBattleKey(battle) === effectiveSelectedBattle
    );

    const previousBattleKey = BattleHelpers.getAdjacentRequiredBattleKey(
        game,
        effectiveSelectedBattle,
        run.gender,
        -1
    );
    const nextBattleKey = BattleHelpers.getAdjacentRequiredBattleKey(
        game,
        effectiveSelectedBattle,
        run.gender,
        1
    );

    const caught = run.caughtPokemon.find(
        (pokemon) => pokemon.location === selectedLocation
    );
    const tagPartnerTeam = BattleHelpers.getTagPartnerTeam(
        game,
        selectedTagPartner,
        run.starter
    );
    const tagPartnerMon =
        selectedTagMemberIndex !== undefined
            ? tagPartnerTeam[Number(selectedTagMemberIndex)]
            : undefined;
    const team = BattleHelpers.getSelectedTeam(
        game,
        effectiveSelectedBattle,
        run.starter,
        run.gender
    );
    const mon = team[Number(selectedMemberIndex)];
    const aiMoveName =
        activeMove.side === 'defender' ? defender.moves[activeMove.index] : '';
    const canShowAi = !!aiMoveName;
    const aiRoutines = MoveHelpers.getMoveAi(
        game.moveAi,
        MoveHelpers.getSlugByName(game.dataSource, aiMoveName) ?? ''
    );
    const aiFlags = battleCardBattle
        ? BattleHelpers.getMemberAiFlags(
              battleCardBattle,
              run.starter,
              game,
              Number(selectedMemberIndex)
          )
        : [];

    // The calc's held item is edited independently of the caught/team
    // Pokémon's own held item (a "what if" sandbox), so a form change
    // reflects whichever item is currently selected here rather than the
    // item stored on the original Pokémon.
    const attackerDisplaySlug = attacker.speciesSlug
        ? PokemonHelpers.getDisplaySlug(game.dataSource, {
              slug: attacker.speciesSlug,
              heldItem: attacker.heldItem
                  ? ItemHelpers.getHeldItemSlugByName(
                        game.dataSource,
                        attacker.heldItem
                    )
                  : undefined,
          })
        : undefined;
    const defenderDisplaySlug = defender.speciesSlug
        ? PokemonHelpers.getDisplaySlug(game.dataSource, {
              slug: defender.speciesSlug,
              heldItem: defender.heldItem
                  ? ItemHelpers.getHeldItemSlugByName(
                        game.dataSource,
                        defender.heldItem
                    )
                  : undefined,
          })
        : undefined;

    const playerInput: CalcPokemonInput | null = attacker.speciesSlug
        ? {
              abilityName: attacker.abilityName,
              boosts: attacker.boosts,
              evs: attacker.evs,
              gender: attacker.gender,
              heldItem: attacker.heldItem,
              currentHp: attacker.currentHp,
              ivs: attacker.ivs,
              level: attacker.level,
              nature: attacker.nature,
              species:
                  PokemonHelpers.getPokemonData(
                      game.dataSource,
                      attackerDisplaySlug ?? ''
                  )?.name ?? attacker.speciesSlug,
              status: attacker.status,
          }
        : null;
    const trainerInput: CalcPokemonInput | null = mon
        ? {
              abilityName: defender.abilityName,
              boosts: defender.boosts,
              evs: defender.evs,
              gender: defender.gender,
              heldItem: defender.heldItem,
              currentHp: defender.currentHp,
              ivs: defender.ivs,
              level: defender.level,
              nature: defender.nature,
              species:
                  PokemonHelpers.getPokemonData(
                      game.dataSource,
                      defenderDisplaySlug ?? ''
                  )?.name ?? defender.speciesSlug,
              status: defender.status,
          }
        : null;

    const playerBaseStats = attackerDisplaySlug
        ? PokemonHelpers.getPokemonStats(
              game.dataSource,
              attackerDisplaySlug,
              game.generation
          )
        : undefined;
    const playerSpeed =
        playerBaseStats && playerInput
            ? StatHelpers.getBattleSpeed(
                  StatHelpers.calculateStats(
                      playerBaseStats,
                      playerInput.level,
                      playerInput.ivs,
                      playerInput.evs,
                      playerInput.nature as Nature
                  ).spe,
                  attacker.boosts.spe,
                  field.playerSide.isTailwind,
                  attacker.abilityName,
                  attacker.status
              )
            : undefined;

    const trainerBaseStats = defenderDisplaySlug
        ? PokemonHelpers.getPokemonStats(
              game.dataSource,
              defenderDisplaySlug,
              game.generation
          )
        : undefined;
    const trainerSpeed =
        trainerBaseStats && trainerInput
            ? StatHelpers.getBattleSpeed(
                  StatHelpers.calculateStats(
                      trainerBaseStats,
                      trainerInput.level,
                      trainerInput.ivs,
                      trainerInput.evs,
                      trainerInput.nature as Nature
                  ).spe,
                  defender.boosts.spe,
                  field.trainerSide.isTailwind,
                  defender.abilityName,
                  defender.status
              )
            : undefined;

    const playerSpeedComparison: SpeedComparison | undefined =
        playerSpeed === undefined || trainerSpeed === undefined
            ? undefined
            : playerSpeed === trainerSpeed
              ? 'tie'
              : playerSpeed > trainerSpeed
                ? 'faster'
                : 'slower';
    const trainerSpeedComparison: SpeedComparison | undefined =
        playerSpeedComparison === 'faster'
            ? 'slower'
            : playerSpeedComparison === 'slower'
              ? 'faster'
              : playerSpeedComparison;

    const attackerField: CalcField = {
        ...field,
        attackerSide: field.playerSide,
        defenderSide: field.trainerSide,
    };
    const defenderField: CalcField = {
        ...field,
        attackerSide: field.trainerSide,
        defenderSide: field.playerSide,
    };

    // -------------------------------------------------------------------------
    // EFFECTS
    // -------------------------------------------------------------------------

    // On caught or tagPartnerMon changing — the previously loaded
    // ability/nature/level/IVs/EVs/moves belonged to a different (or no)
    // Pokémon. A selected tag partner member always takes precedence over
    // the box, since selecting either one clears the other's selection.
    useEffect(() => {
        if (tagPartnerMon) {
            dispatchAttacker({
                type: 'LOAD',
                abilityName:
                    (tagPartnerMon.ability &&
                        AbilityHelpers.getAbilityData(tagPartnerMon.ability)
                            ?.name) ??
                    tagPartnerMon.ability ??
                    '',
                evs: StatHelpers.normalizeStats(tagPartnerMon.evs, 0),
                gender:
                    tagPartnerMon.gender === 'genderless'
                        ? undefined
                        : tagPartnerMon.gender,
                heldItem:
                    (tagPartnerMon.heldItem &&
                        ItemHelpers.getHeldItemData(
                            game.dataSource,
                            tagPartnerMon.heldItem
                        )?.name) ??
                    tagPartnerMon.heldItem ??
                    '',
                ivs: StatHelpers.normalizeStats(tagPartnerMon.ivs, MAX_IV),
                level: tagPartnerMon.level,
                moves: padMoves(
                    (
                        tagPartnerMon.moves ??
                        PokemonHelpers.getMovesAtLevel(
                            game.dataSource,
                            tagPartnerMon.slug,
                            game.version,
                            tagPartnerMon.level
                        )
                    ).map(
                        (slug) =>
                            MoveHelpers.getMoveData(game.dataSource, slug)
                                ?.name ?? slug
                    )
                ),
                nature: tagPartnerMon.nature ?? Object.values(Nature)[0],
                speciesSlug: tagPartnerMon.slug,
            });
            return;
        }

        if (!caught) {
            dispatchAttacker({ type: 'CLEAR' });
            return;
        }

        dispatchAttacker({
            type: 'LOAD',
            abilityName:
                (caught.ability &&
                    AbilityHelpers.getAbilityData(caught.ability)?.name) ??
                caught.ability ??
                '',
            evs: StatHelpers.normalizeStats(caught.evs, 0),
            gender: caught.gender === 'genderless' ? undefined : caught.gender,
            heldItem:
                (caught.heldItem &&
                    ItemHelpers.getHeldItemData(
                        game.dataSource,
                        caught.heldItem
                    )?.name) ??
                caught.heldItem ??
                '',
            ivs: StatHelpers.normalizeStats(caught.ivs, MAX_IV),
            level: caught.level,
            moves: padMoves(
                caught.moves.map(
                    (slug) =>
                        MoveHelpers.getMoveData(game.dataSource, slug)?.name ??
                        slug
                )
            ),
            nature: caught.nature ?? Object.values(Nature)[0],
            speciesSlug: caught.slug,
        });
    }, [caught, tagPartnerMon, game.dataSource, game.generation, game.version]);

    // On mon changing — the previously loaded ability/status/stat stages
    // belonged to a different (or no) team member.
    useEffect(() => {
        if (!mon) {
            dispatchDefender({ type: 'RESET' });
            return;
        }

        dispatchDefender({
            type: 'LOAD',
            abilityName:
                (mon.ability &&
                    AbilityHelpers.getAbilityData(mon.ability)?.name) ??
                mon.ability ??
                '',
            evs: StatHelpers.normalizeStats(mon.evs, 0),
            gender: mon.gender === 'genderless' ? undefined : mon.gender,
            heldItem:
                (mon.heldItem &&
                    ItemHelpers.getHeldItemData(game.dataSource, mon.heldItem)
                        ?.name) ??
                mon.heldItem ??
                '',
            ivs: StatHelpers.normalizeStats(mon.ivs, MIN_IV),
            level: mon.level,
            moves: padMoves(
                (
                    mon.moves ??
                    PokemonHelpers.getMovesAtLevel(
                        game.dataSource,
                        mon.slug,
                        game.version,
                        mon.level
                    )
                ).map(
                    (slug) =>
                        MoveHelpers.getMoveData(game.dataSource, slug)?.name ??
                        slug
                )
            ),
            nature: mon.nature ?? Object.values(Nature)[0],
            speciesSlug: mon.slug,
        });
    }, [mon, game.dataSource, game.generation, game.version]);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    // Selecting a box Pokémon takes the attacker slot back from whichever
    // tag partner member was previously selected, since only one source
    // feeds the attacker at a time.
    const handleSelectBoxPokemon = (location: string): void => {
        setSelectedLocation(location);
        setSelectedTagMemberIndex(undefined);
    };

    const handleSelectTagPartner = (battleKey: string): void => {
        setSelectedTagPartner(battleKey);
        setSelectedTagMemberIndex(undefined);
    };

    // Selecting a tag partner's team member takes the attacker slot back
    // from whichever box Pokémon was previously selected.
    const handleSelectTagPartnerMember = (index: string): void => {
        setSelectedTagMemberIndex(index);
        setSelectedLocation('');
    };

    const handleAttackerAbilityChange = (value: string): void => {
        dispatchAttacker({ type: 'SET_ABILITY', abilityName: value });
    };

    const handleAttackerGenderChange = (gender: 'male' | 'female'): void => {
        dispatchAttacker({ type: 'SET_GENDER', gender });
    };

    const handleAttackerNatureChange = (value: string): void => {
        dispatchAttacker({ type: 'SET_NATURE', nature: value as Nature });
    };

    const handleAttackerLevelChange = (value: number): void => {
        const level = Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, value));
        dispatchAttacker({ type: 'SET_LEVEL', level });
    };

    const handleAttackerCurrentHpChange = (value: number): void => {
        dispatchAttacker({ type: 'SET_CURRENT_HP', currentHp: value });
    };

    const handleAttackerStatusChange = (value: string): void => {
        dispatchAttacker({ type: 'SET_STATUS', status: value });
    };

    const handleAttackerIvChange = (
        stat: keyof StatValues,
        rawValue: number
    ): void => {
        const value = Math.min(MAX_IV, Math.max(MIN_IV, rawValue));
        dispatchAttacker({ type: 'SET_IV', stat, value });
    };

    const handleAttackerBoostChange = (
        stat: Exclude<keyof StatValues, 'hp'>,
        value: number
    ): void => {
        dispatchAttacker({ type: 'SET_BOOST', stat, value });
    };

    const handleAttackerMoveChange = (index: number, value: string): void => {
        dispatchAttacker({ type: 'SET_MOVE', index, value });
    };

    const handleAttackerHeldItemChange = (value: string): void => {
        dispatchAttacker({ type: 'SET_HELD_ITEM', heldItem: value });
    };

    const handleAttackerSpeciesChange = (slug: string): void => {
        const abilitySlug = PokemonHelpers.getPokemonAbilities(
            game.dataSource,
            slug,
            game.generation
        )?.slot1;
        dispatchAttacker({
            type: 'SET_SPECIES',
            abilityName:
                (abilitySlug &&
                    AbilityHelpers.getAbilityData(abilitySlug)?.name) ??
                abilitySlug ??
                '',
            gender: getSpeciesDefaultGender(slug),
            moves: padMoves(
                PokemonHelpers.getMovesAtLevel(
                    game.dataSource,
                    slug,
                    game.version,
                    attacker.level
                ).map(
                    (moveSlug) =>
                        MoveHelpers.getMoveData(game.dataSource, moveSlug)
                            ?.name ?? moveSlug
                )
            ),
            speciesSlug: slug,
        });
    };

    const handleDefenderAbilityChange = (value: string): void => {
        dispatchDefender({ type: 'SET_ABILITY', abilityName: value });
    };

    const handleDefenderGenderChange = (gender: 'male' | 'female'): void => {
        dispatchDefender({ type: 'SET_GENDER', gender });
    };

    const handleDefenderNatureChange = (value: string): void => {
        dispatchDefender({ type: 'SET_NATURE', nature: value as Nature });
    };

    const handleDefenderLevelChange = (value: number): void => {
        const level = Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, value));
        dispatchDefender({ type: 'SET_LEVEL', level });
    };

    const handleDefenderCurrentHpChange = (value: number): void => {
        dispatchDefender({ type: 'SET_CURRENT_HP', currentHp: value });
    };

    const handleDefenderStatusChange = (value: string): void => {
        dispatchDefender({ type: 'SET_STATUS', status: value });
    };

    const handleDefenderBoostChange = (
        stat: Exclude<keyof StatValues, 'hp'>,
        value: number
    ): void => {
        dispatchDefender({ type: 'SET_BOOST', stat, value });
    };

    const handleDefenderHeldItemChange = (value: string): void => {
        dispatchDefender({ type: 'SET_HELD_ITEM', heldItem: value });
    };

    const handleDefenderIvChange = (
        stat: keyof StatValues,
        rawValue: number
    ): void => {
        const value = Math.min(MAX_IV, Math.max(MIN_IV, rawValue));
        dispatchDefender({ type: 'SET_IV', stat, value });
    };

    const handleDefenderMoveChange = (index: number, value: string): void => {
        dispatchDefender({ type: 'SET_MOVE', index, value });
    };

    const handleDefenderSpeciesChange = (slug: string): void => {
        const abilitySlug = PokemonHelpers.getPokemonAbilities(
            game.dataSource,
            slug,
            game.generation
        )?.slot1;
        dispatchDefender({
            type: 'SET_SPECIES',
            abilityName:
                (abilitySlug &&
                    AbilityHelpers.getAbilityData(abilitySlug)?.name) ??
                abilitySlug ??
                '',
            gender: getSpeciesDefaultGender(slug),
            moves: padMoves(
                PokemonHelpers.getMovesAtLevel(
                    game.dataSource,
                    slug,
                    game.version,
                    defender.level
                ).map(
                    (moveSlug) =>
                        MoveHelpers.getMoveData(game.dataSource, moveSlug)
                            ?.name ?? moveSlug
                )
            ),
            speciesSlug: slug,
        });
    };

    const handleBattleCardMemberSelect = (memberIndex: number): void => {
        setSelectedMemberIndex(String(memberIndex));
    };

    const handleBattleCardMoveSelect = (
        memberIndex: number,
        moveIndex: number
    ): void => {
        setSelectedMemberIndex(String(memberIndex));
        setActiveMove({ index: moveIndex, side: 'defender' });
    };

    const handleBattleCardWipe = async (battleKey: string): Promise<void> => {
        await RunHelpers.recordWipe(game, run, battleKey);
    };

    const handleAiButtonClick = (): void => {
        setIsAiModalOpen(true);
    };

    const handleAiModalClose = (): void => {
        setIsAiModalOpen(false);
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div className={styles['calc-tab']}>
            <div className={styles['subtab-row']}>
                <Subtabs
                    activeSubtab={subtab}
                    onSubtabChange={setSubtab}
                    subtabs={SUBTABS}
                />
                {subtab === 'calculator' && canShowAi && (
                    <button
                        className={styles['ai-button']}
                        onClick={handleAiButtonClick}
                        type="button"
                    >
                        AI routine
                    </button>
                )}
            </div>
            {isAiModalOpen && canShowAi && (
                <AiMoveModal
                    accentColor={game.accentColor}
                    aiFlags={aiFlags}
                    buttonTextColor={game.textContrastColor}
                    moveName={aiMoveName}
                    onClose={handleAiModalClose}
                    routines={aiRoutines}
                />
            )}
            <div className={styles.calculator} hidden={subtab !== 'calculator'}>
                <div className={styles.results}>
                    <DamageResultsPanel
                        activeMove={activeMove}
                        attackerField={attackerField}
                        attackerIvs={attacker.ivs}
                        attackerMoves={attacker.moves}
                        dataSource={game.dataSource}
                        defenderField={defenderField}
                        defenderIvs={defender.ivs}
                        defenderMoves={defender.moves}
                        generation={game.generation}
                        onSelectMove={setActiveMove}
                        playerInput={playerInput}
                        trainerInput={trainerInput}
                    />
                    {battleCardBattle && (
                        <BattleCard
                            battle={battleCardBattle}
                            game={game}
                            generation={game.generation}
                            mode="select"
                            nextBattleKey={nextBattleKey}
                            onSelectBattle={onSelectBattle}
                            onSelectMember={handleBattleCardMemberSelect}
                            onSelectMove={handleBattleCardMoveSelect}
                            onWipeBattle={handleBattleCardWipe}
                            previousBattleKey={previousBattleKey}
                            starter={run.starter}
                            variant={game.pokemonAssetFolder ?? game.version}
                            version={game.version}
                        />
                    )}
                </div>
                <div className={styles.attacker}>
                    <PokemonPanel
                        abilityName={attacker.abilityName}
                        boosts={attacker.boosts}
                        evs={attacker.evs}
                        game={game}
                        gender={attacker.gender}
                        heldItem={attacker.heldItem}
                        currentHp={attacker.currentHp}
                        isTailwind={field.playerSide.isTailwind}
                        ivs={attacker.ivs}
                        level={attacker.level}
                        moves={attacker.moves}
                        nature={attacker.nature}
                        onAbilityChange={handleAttackerAbilityChange}
                        onBoostChange={handleAttackerBoostChange}
                        onGenderChange={handleAttackerGenderChange}
                        onHeldItemChange={handleAttackerHeldItemChange}
                        onCurrentHpChange={handleAttackerCurrentHpChange}
                        onIvChange={handleAttackerIvChange}
                        onLevelChange={handleAttackerLevelChange}
                        onMoveChange={handleAttackerMoveChange}
                        onNatureChange={handleAttackerNatureChange}
                        onSelectSpecies={onSelectSpecies}
                        onSpeciesChange={handleAttackerSpeciesChange}
                        onStatusChange={handleAttackerStatusChange}
                        pokemonSlug={attackerDisplaySlug}
                        speedComparison={playerSpeedComparison}
                        status={attacker.status}
                    />
                    <BoxSelectPanel
                        dataSource={game.dataSource}
                        enemySpeed={trainerSpeed}
                        generation={game.generation}
                        onSelectPokemon={handleSelectBoxPokemon}
                        run={run}
                        selectedLocation={selectedLocation}
                    />
                    {tagPartnerOptions.length > 0 && (
                        <TagTeamSelectPanel
                            enemySpeed={trainerSpeed}
                            game={game}
                            onSelectMember={handleSelectTagPartnerMember}
                            onSelectTagPartner={handleSelectTagPartner}
                            options={tagPartnerOptions}
                            selectedMemberIndex={selectedTagMemberIndex}
                            selectedTagPartner={selectedTagPartner}
                            starter={run.starter}
                        />
                    )}
                </div>
                <FieldEffectsPanel
                    field={field}
                    generation={game.generation}
                    onChange={setField}
                />
                <div className={styles.defender}>
                    <PokemonPanel
                        abilityName={defender.abilityName}
                        boosts={defender.boosts}
                        evs={defender.evs}
                        game={game}
                        gender={defender.gender}
                        heldItem={defender.heldItem}
                        currentHp={defender.currentHp}
                        isTailwind={field.trainerSide.isTailwind}
                        ivs={defender.ivs}
                        level={defender.level}
                        moves={defender.moves}
                        nature={defender.nature}
                        onAbilityChange={handleDefenderAbilityChange}
                        onBoostChange={handleDefenderBoostChange}
                        onGenderChange={handleDefenderGenderChange}
                        onHeldItemChange={handleDefenderHeldItemChange}
                        onCurrentHpChange={handleDefenderCurrentHpChange}
                        onIvChange={handleDefenderIvChange}
                        onLevelChange={handleDefenderLevelChange}
                        onMoveChange={handleDefenderMoveChange}
                        onNatureChange={handleDefenderNatureChange}
                        onSelectSpecies={onSelectSpecies}
                        onSpeciesChange={handleDefenderSpeciesChange}
                        onStatusChange={handleDefenderStatusChange}
                        pokemonSlug={defenderDisplaySlug}
                        speedComparison={trainerSpeedComparison}
                        status={defender.status}
                    />
                    <TeamSelectPanel
                        game={game}
                        nextBattleKey={nextBattleKey}
                        onSelectBattle={onSelectBattle}
                        onSelectMember={setSelectedMemberIndex}
                        previousBattleKey={previousBattleKey}
                        run={run}
                        selectedBattle={effectiveSelectedBattle}
                        selectedMemberIndex={selectedMemberIndex}
                    />
                </div>
            </div>
            <div hidden={subtab !== 'planner'}>
                <LineBuilder
                    game={game}
                    key={effectiveSelectedBattle}
                    onSelectBattle={onSelectBattle}
                    run={run}
                    selectedBattle={effectiveSelectedBattle}
                />
            </div>
        </div>
    );
};

export default CalcTab;
