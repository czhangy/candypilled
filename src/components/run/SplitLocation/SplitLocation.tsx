'use client';

import { useState, useSyncExternalStore } from 'react';
import { StaticImageData } from 'next/image';
import BattleCard from '@/components/run/BattleCard/BattleCard';
import LocationSelectModal from '@/components/run/LocationSelectModal/LocationSelectModal';
import ChevronIcon from '@/lib/icons/ChevronIcon';
import { EncounterMethod, MapAnchor, PokemonStatus } from '@/lib/static/enums';
import {
    AreaRef,
    Battle,
    CaughtPokemon,
    Encounter,
    Game,
    Location,
    LocationItem,
    LocationMapImage,
    MapTransition,
    MethodSplit,
    Run,
    Shop,
    TutorMove,
} from '@/lib/static/types';
import BattleHelpers from '@/lib/utils/BattleHelpers';
import EncounterHelpers from '@/lib/utils/EncounterHelpers';
import EvolutionHelpers from '@/lib/utils/EvolutionHelpers';
import NotesHelpers from '@/lib/utils/NotesHelpers';
import PersonalBestHelpers from '@/lib/utils/PersonalBestHelpers';
import RunHelpers from '@/lib/utils/RunHelpers';
import SettingsHelpers from '@/lib/utils/SettingsHelpers';
import SplitHelpers from '@/lib/utils/SplitHelpers';
import EncounterTable from './EncounterTable/EncounterTable';
import ItemTable from './ItemTable/ItemTable';
import LocationMap from './LocationMap/LocationMap';
import PokedexTile from './PokedexTile/PokedexTile';
import ShopTable from './ShopTable/ShopTable';
import styles from './SplitLocation.module.scss';
import TutorTable from './TutorTable/TutorTable';

type SplitLocationProps = {
    game: Game;
    index: number;
    location: Location;
    onSelectAbility: (slug: string) => void;
    onSelectBattleMarker: (battleKey: string) => void;
    onSelectItem: (slug: string) => void;
    onSelectLocation: (location: string) => void;
    onSelectMove: (slug: string) => void;
    onSelectSpecies: (species: string) => void;
    onSelectTrainer: (battleKey: string) => void;
    onSelectTransition: (destination: AreaRef, source: AreaRef) => void;
    run: Run;
    selectedBattleKey?: string;
    selectedSubareaName: string | undefined;
    splitName: string | undefined;
    transitionSource: AreaRef | undefined;
    variant: string;
};

const SplitLocation: React.FC<SplitLocationProps> = ({
    game,
    index,
    location,
    onSelectAbility,
    onSelectBattleMarker,
    onSelectItem,
    onSelectLocation,
    onSelectMove,
    onSelectSpecies,
    onSelectTrainer,
    onSelectTransition,
    run,
    selectedBattleKey,
    selectedSubareaName,
    splitName,
    transitionSource,
    variant,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    type Section = {
        map?: StaticImageData;
        mapAnchor?: MapAnchor;
        battles: Battle[];
        encounters?: Encounter[];
        items: LocationItem[];
        methodSplits: MethodSplit[];
        shops: Shop[];
        transitions: MapTransition[];
        tutorMoves: TutorMove[];
    };

    // -------------------------------------------------------------------------
    // HOOKS
    // -------------------------------------------------------------------------

    const settings = useSyncExternalStore(
        SettingsHelpers.subscribe,
        SettingsHelpers.getSnapshot,
        SettingsHelpers.getServerSnapshot
    );

    // -------------------------------------------------------------------------
    // COMPUTATIONS
    // -------------------------------------------------------------------------

    const resolveMap = (map: LocationMapImage): StaticImageData => {
        if ('male' in map) return map[run.gender];
        if (game.name in map) {
            return (map as Record<string, StaticImageData>)[game.name];
        }
        return map as StaticImageData;
    };

    const getDefaultSelectedBattle = (
        subareaIndex: number
    ): Battle | undefined => {
        const subarea = location.subareas?.[subareaIndex];
        const rawBattles = location.subareas
            ? (subarea?.battles ?? [])
            : (location.battles ?? []);
        const battles = BattleHelpers.filterBySplit(
            BattleHelpers.filterByGame(
                BattleHelpers.filterByGender(rawBattles, run.gender),
                game
            ),
            splitName,
            game
        );

        const queriedBattle = battles.find(
            (battle) => BattleHelpers.getBattleKey(battle) === selectedBattleKey
        );
        if (queriedBattle) return queriedBattle;

        return battles[0];
    };

    const getAllBattles = (): {
        battle: Battle;
        subareaIndex: number;
    }[] => {
        const battlesBySubarea = location.subareas
            ? location.subareas.map((subarea, subareaIndex) => ({
                  battles: BattleHelpers.filterBySplit(
                      BattleHelpers.filterByGame(
                          BattleHelpers.filterByGender(
                              subarea.battles ?? [],
                              run.gender
                          ),
                          game
                      ),
                      splitName,
                      game
                  ),
                  subareaIndex,
              }))
            : [
                  {
                      battles: BattleHelpers.filterBySplit(
                          BattleHelpers.filterByGame(
                              BattleHelpers.filterByGender(
                                  location.battles ?? [],
                                  run.gender
                              ),
                              game
                          ),
                          splitName,
                          game
                      ),
                      subareaIndex: 0,
                  },
              ];

        return battlesBySubarea.flatMap(({ battles, subareaIndex }) =>
            battles.map((battle) => ({ battle, subareaIndex }))
        );
    };

    const getInitialSubareaIndex = (): number => {
        if (!location.subareas || location.subareas.length === 0) {
            return 0;
        }

        const namedIndex = location.subareas.findIndex(
            (subarea) => subarea.name === selectedSubareaName
        );
        if (namedIndex !== -1) return namedIndex;

        if (selectedBattleKey) {
            const queried = getAllBattles().find(
                ({ battle }) =>
                    BattleHelpers.getBattleKey(battle) === selectedBattleKey
            );
            if (queried) return queried.subareaIndex;
        }

        return 0;
    };

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [isOpen, setIsOpen] = useState(true);
    const [selectedSubareaIndex, setSelectedSubareaIndex] = useState<number>(
        getInitialSubareaIndex
    );
    const [selectedBattle, setSelectedBattle] = useState<Battle | undefined>(
        () => getDefaultSelectedBattle(getInitialSubareaIndex())
    );
    const [isTagPartnerSelected, setIsTagPartnerSelected] = useState(false);
    // Where the player just came from via a transition, until they pick a
    // subarea by hand; the map centers on the way back to it.
    const [arrivedFrom, setArrivedFrom] = useState<AreaRef | undefined>(
        transitionSource
    );
    const [selectedEncounter, setSelectedEncounter] = useState<
        Encounter | undefined
    >(undefined);
    const [speciesOverride, setSpeciesOverride] = useState<string | undefined>(
        undefined
    );
    const [pendingHatchDetails, setPendingHatchDetails] = useState<
        | Pick<
              CaughtPokemon,
              | 'ability'
              | 'evs'
              | 'gender'
              | 'ivs'
              | 'level'
              | 'moves'
              | 'nature'
              | 'slug'
          >
        | undefined
    >(undefined);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleHeaderClick = (): void => {
        setIsOpen((previousIsOpen) => !previousIsOpen);
    };

    const handleSubareaClick = (index: number): void => {
        setArrivedFrom(undefined);
        setSelectedSubareaIndex(index);
        setSelectedBattle(getDefaultSelectedBattle(index));
        setSelectedEncounter(undefined);
        setSpeciesOverride(undefined);
        setIsTagPartnerSelected(false);
    };

    const handleTagPartnerClick = (): void => {
        setIsTagPartnerSelected(true);
    };

    // A transition to another subarea of this same location only swaps the
    // local subarea; anything else navigates to the destination location.
    const handleTransitionClick = (transition: MapTransition): void => {
        const source: AreaRef = {
            location: location.name,
            subarea: location.subareas?.[selectedSubareaIndex].name,
        };
        if (transition.location !== location.name) {
            onSelectTransition(
                { location: transition.location, subarea: transition.subarea },
                source
            );
            return;
        }

        const subareaIndex =
            location.subareas?.findIndex(
                (subarea) => subarea.name === transition.subarea
            ) ?? -1;
        if (subareaIndex === -1) return;

        handleSubareaClick(subareaIndex);
        setArrivedFrom(source);
    };

    const handleEncounterSelect = (encounter: Encounter): void => {
        setSelectedEncounter(encounter);
        setSpeciesOverride(undefined);
    };

    const handleAddPokemon = async (
        details: Pick<
            CaughtPokemon,
            | 'ability'
            | 'evs'
            | 'gender'
            | 'ivs'
            | 'level'
            | 'moves'
            | 'nature'
            | 'slug'
        >,
        hatchLocation?: string
    ): Promise<void> => {
        const updatedRun: Run = {
            ...run,
            caughtPokemon: [
                ...run.caughtPokemon,
                {
                    ...details,
                    heldItem: undefined,
                    location: isEggEncounter
                        ? (hatchLocation ?? '')
                        : location.name,
                    status: PokemonStatus.Alive,
                },
            ],
            missedLocations: run.missedLocations.filter(
                (missedLocation) => missedLocation !== location.name
            ),
        };

        await RunHelpers.saveRun(game, updatedRun);
    };

    const handlePokedexTileAddPokemon = (
        details: Pick<
            CaughtPokemon,
            | 'ability'
            | 'evs'
            | 'gender'
            | 'ivs'
            | 'level'
            | 'moves'
            | 'nature'
            | 'slug'
        >
    ): void => {
        if (isEggEncounter) {
            setPendingHatchDetails(details);
            return;
        }

        handleAddPokemon(details);
    };

    const handleHatchLocationSelect = (hatchLocation: string): void => {
        if (!pendingHatchDetails) return;
        handleAddPokemon(pendingHatchDetails, hatchLocation);
    };

    const handleRemovePokemon = async (): Promise<void> => {
        const updatedRun: Run = {
            ...run,
            caughtPokemon: run.caughtPokemon.filter(
                (caught) => caught.location !== location.name
            ),
        };

        await RunHelpers.saveRun(game, updatedRun);
    };

    const handleToggleMissed = async (): Promise<void> => {
        const updatedRun: Run = {
            ...run,
            missedLocations: isMissed
                ? run.missedLocations.filter(
                      (missedLocation) => missedLocation !== location.name
                  )
                : [...run.missedLocations, location.name],
        };

        await RunHelpers.saveRun(game, updatedRun);
    };

    const handleWipeBattle = async (battleKey: string): Promise<void> => {
        await NotesHelpers.recordWipe(game, battleKey);
        await PersonalBestHelpers.considerCandidate(game, run.gender, {
            battleKey,
        });
        await RunHelpers.saveRun(game, { ...run, wipe: true });
    };

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const dupes = run.caughtPokemon.map((caught) => caught.slug);
    const isMissed = run.missedLocations.includes(location.name);
    const usedLocations = RunHelpers.getUsedLocations(run);
    const encounter = run.caughtPokemon.find(
        (caught) => caught.location === location.name
    )?.slug;
    let section: Section;
    if (location.subareas) {
        const subarea = location.subareas[selectedSubareaIndex];
        section = {
            map: resolveMap(subarea.map),
            mapAnchor: subarea.mapAnchor,
            battles: BattleHelpers.filterBySplit(
                BattleHelpers.filterByGame(
                    BattleHelpers.filterByGender(
                        subarea.battles ?? [],
                        run.gender
                    ),
                    game
                ),
                splitName,
                game
            ),
            encounters: subarea.encountersKey
                ? game.encounters[subarea.encountersKey]
                : undefined,
            items: subarea.items ?? [],
            methodSplits: subarea.methodSplits ?? [],
            shops: subarea.shops ?? [],
            transitions: BattleHelpers.filterByGame(
                subarea.transitions ?? [],
                game
            ),
            tutorMoves: subarea.tutorMoves ?? [],
        };
    } else {
        section = {
            map: location.map && resolveMap(location.map),
            mapAnchor: location.mapAnchor,
            battles: BattleHelpers.filterBySplit(
                BattleHelpers.filterByGame(
                    BattleHelpers.filterByGender(
                        location.battles ?? [],
                        run.gender
                    ),
                    game
                ),
                splitName,
                game
            ),
            encounters: location.encountersKey
                ? game.encounters[location.encountersKey]
                : undefined,
            items: location.items ?? [],
            methodSplits: location.methodSplits ?? [],
            shops: location.shops ?? [],
            transitions: BattleHelpers.filterByGame(
                location.transitions ?? [],
                game
            ),
            tutorMoves: location.tutorMoves ?? [],
        };
    }
    const currentTagPartner = BattleHelpers.filterBySplit(
        BattleHelpers.filterByGender(
            (location.subareas
                ? location.subareas[selectedSubareaIndex].tagPartner
                : location.tagPartner) ?? [],
            run.gender
        ),
        splitName,
        game
    )[0];
    const tagPartnerBattleKey = currentTagPartner?.battleKey;
    const tagPartnerBattle: Battle | undefined = tagPartnerBattleKey
        ? { battleKey: tagPartnerBattleKey, x: 0, y: 0 }
        : undefined;
    // The midpoint of this subarea's transitions back to where the player
    // came from (several when the edge is split by obstacles).
    const arrivalTransitions = arrivedFrom
        ? section.transitions.filter(
              (transition) =>
                  transition.location === arrivedFrom.location &&
                  transition.subarea === arrivedFrom.subarea
          )
        : [];
    const arrivalXs = arrivalTransitions.map((transition) => transition.x);
    const arrivalYs = arrivalTransitions.map((transition) => transition.y);
    const arrivalPoint =
        arrivalTransitions.length > 0
            ? {
                  x: (Math.min(...arrivalXs) + Math.max(...arrivalXs)) / 2,
                  y: (Math.min(...arrivalYs) + Math.max(...arrivalYs)) / 2,
              }
            : undefined;
    const isStarterEncounter = selectedEncounter
        ? selectedEncounter.method === EncounterMethod.Starter
        : !!encounter &&
          !!section.encounters?.some(
              (locationEncounter) =>
                  locationEncounter.method === EncounterMethod.Starter &&
                  EvolutionHelpers.isSameEvolutionLine(
                      game.dataSource,
                      locationEncounter.species,
                      encounter,
                      game.generation
                  )
          );
    const isEggEncounter = selectedEncounter
        ? selectedEncounter.method === EncounterMethod.Egg
        : !!encounter &&
          !!section.encounters?.some(
              (locationEncounter) =>
                  locationEncounter.method === EncounterMethod.Egg &&
                  EvolutionHelpers.isSameEvolutionLine(
                      game.dataSource,
                      locationEncounter.species,
                      encounter,
                      game.generation
                  )
          );
    const allEncountersHidden =
        !!section.encounters &&
        EncounterHelpers.areAllEncountersHidden(section.encounters, {
            dataSource: game.dataSource,
            settings,
        });
    const visibleEncounters = allEncountersHidden
        ? undefined
        : section.encounters;
    const hasLeftColumn =
        !!visibleEncounters ||
        section.items.length > 0 ||
        section.tutorMoves.length > 0;
    const displayedSpecies = speciesOverride ?? selectedEncounter?.species;
    const hasRightColumn = !!displayedSpecies || section.shops.length > 0;
    const hasLowerSection = hasLeftColumn || hasRightColumn;

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            className={styles['split-location']}
            id={SplitHelpers.getLocationSlug(location.name, index)}
        >
            <div className={styles.header}>
                <button
                    aria-expanded={isOpen}
                    className={styles['name-button']}
                    onClick={handleHeaderClick}
                    type="button"
                >
                    <span className={styles.name}>{location.name}</span>
                </button>
                {location.subareas && location.subareas.length > 1 && (
                    <div className={styles.subareas}>
                        {location.subareas.map((subarea, index) => (
                            <button
                                aria-pressed={index === selectedSubareaIndex}
                                className={[
                                    styles['subarea-button'],
                                    index === selectedSubareaIndex &&
                                        styles['subarea-button--active'],
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                key={subarea.name}
                                onClick={() => handleSubareaClick(index)}
                                type="button"
                            >
                                {subarea.name}
                            </button>
                        ))}
                    </div>
                )}
                <button
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${location.name} details`}
                    className={styles['chevron-button']}
                    onClick={handleHeaderClick}
                    type="button"
                >
                    <span
                        className={[
                            styles.chevron,
                            isOpen && styles['chevron--open'],
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        <ChevronIcon />
                    </span>
                </button>
            </div>
            {(section.map || visibleEncounters) && (
                <div
                    className={[
                        styles['content-wrapper'],
                        isOpen && styles['content-wrapper--open'],
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <div className={styles.content}>
                        <div className={styles['content-inner']}>
                            {section.map && (
                                <LocationMap
                                    alt={`${location.name} map`}
                                    arrivalPoint={arrivalPoint}
                                    battles={section.battles}
                                    game={game}
                                    id={
                                        selectedBattle &&
                                        section.battles.includes(selectedBattle)
                                            ? BattleHelpers.getBattleSlug(
                                                  selectedBattle
                                              )
                                            : undefined
                                    }
                                    isTagPartnerSelected={isTagPartnerSelected}
                                    map={section.map}
                                    mapAnchor={
                                        section.mapAnchor ?? MapAnchor.Center
                                    }
                                    onBattleClick={(battle: Battle) => {
                                        setSelectedBattle(battle);
                                        setIsTagPartnerSelected(false);
                                        onSelectBattleMarker(
                                            BattleHelpers.getBattleKey(battle)
                                        );
                                    }}
                                    onTagPartnerClick={handleTagPartnerClick}
                                    onTransitionClick={handleTransitionClick}
                                    priority={index === 0}
                                    selectedBattle={selectedBattle}
                                    tagPartnerBattleKey={tagPartnerBattleKey}
                                    transitions={section.transitions}
                                />
                            )}
                            {isTagPartnerSelected && tagPartnerBattle ? (
                                <BattleCard
                                    battle={tagPartnerBattle}
                                    game={game}
                                    generation={game.generation}
                                    isTagPartner
                                    mode="link"
                                    onSelectAbility={onSelectAbility}
                                    onSelectItem={onSelectItem}
                                    onSelectMove={onSelectMove}
                                    onSelectSpecies={onSelectSpecies}
                                    onSelectTrainer={onSelectTrainer}
                                    starter={run.starter}
                                    variant={variant}
                                    version={game.version}
                                />
                            ) : (
                                selectedBattle &&
                                section.battles.includes(selectedBattle) && (
                                    <BattleCard
                                        battle={selectedBattle}
                                        game={game}
                                        generation={game.generation}
                                        mode="link"
                                        onSelectAbility={onSelectAbility}
                                        onSelectItem={onSelectItem}
                                        onSelectMove={onSelectMove}
                                        onSelectSpecies={onSelectSpecies}
                                        onSelectTrainer={onSelectTrainer}
                                        onWipeBattle={handleWipeBattle}
                                        starter={run.starter}
                                        variant={variant}
                                        version={game.version}
                                    />
                                )
                            )}
                            {hasLowerSection && (
                                <div className={styles['lower-section']}>
                                    {hasLeftColumn && (
                                        <div className={styles['left-column']}>
                                            {visibleEncounters && (
                                                <EncounterTable
                                                    badgeAssetFolder={
                                                        game.badgeAssetFolder
                                                    }
                                                    caughtHere={encounter}
                                                    dataSource={game.dataSource}
                                                    dupes={dupes}
                                                    encounters={
                                                        visibleEncounters
                                                    }
                                                    generation={game.generation}
                                                    isMissed={isMissed}
                                                    methodSplits={
                                                        section.methodSplits
                                                    }
                                                    onSelectEncounter={
                                                        handleEncounterSelect
                                                    }
                                                    onToggleMissed={
                                                        handleToggleMissed
                                                    }
                                                    selectedSpecies={
                                                        selectedEncounter?.species
                                                    }
                                                />
                                            )}
                                            {section.items.length > 0 && (
                                                <div className={styles.items}>
                                                    <ItemTable
                                                        dataSource={
                                                            game.dataSource
                                                        }
                                                        items={section.items}
                                                    />
                                                </div>
                                            )}
                                            {section.tutorMoves.length > 0 && (
                                                <div className={styles.tutors}>
                                                    <TutorTable
                                                        dataSource={
                                                            game.dataSource
                                                        }
                                                        generation={
                                                            game.generation
                                                        }
                                                        tutorMoves={
                                                            section.tutorMoves
                                                        }
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    {hasRightColumn && (
                                        <div className={styles['right-column']}>
                                            {displayedSpecies && (
                                                <div className={styles.pokedex}>
                                                    <PokedexTile
                                                        dupes={dupes}
                                                        encounter={encounter}
                                                        game={game}
                                                        generation={
                                                            game.generation
                                                        }
                                                        isEggEncounter={
                                                            isEggEncounter
                                                        }
                                                        isLocationMissed={
                                                            isMissed
                                                        }
                                                        isStarterEncounter={
                                                            isStarterEncounter
                                                        }
                                                        maxLevel={
                                                            selectedEncounter?.maxLevel ??
                                                            null
                                                        }
                                                        minLevel={
                                                            selectedEncounter?.minLevel ??
                                                            null
                                                        }
                                                        mode="catch"
                                                        onAddPokemon={
                                                            handlePokedexTileAddPokemon
                                                        }
                                                        onRemovePokemon={
                                                            handleRemovePokemon
                                                        }
                                                        onSelectAbility={
                                                            onSelectAbility
                                                        }
                                                        onSelectLocation={
                                                            onSelectLocation
                                                        }
                                                        onSelectMove={
                                                            onSelectMove
                                                        }
                                                        onSelectSpecies={(
                                                            species: string
                                                        ) =>
                                                            setSpeciesOverride(
                                                                species
                                                            )
                                                        }
                                                        onSelectSpeciesLink={
                                                            onSelectSpecies
                                                        }
                                                        originalSpecies={
                                                            selectedEncounter?.species
                                                        }
                                                        species={
                                                            displayedSpecies
                                                        }
                                                        usedLocations={
                                                            usedLocations
                                                        }
                                                        variant={variant}
                                                    />
                                                </div>
                                            )}
                                            {section.shops.length > 0 && (
                                                <div className={styles.shops}>
                                                    <ShopTable
                                                        dataSource={
                                                            game.dataSource
                                                        }
                                                        shops={section.shops}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            {pendingHatchDetails && (
                <LocationSelectModal
                    game={game}
                    onClose={() => setPendingHatchDetails(undefined)}
                    onSelect={handleHatchLocationSelect}
                    run={run}
                />
            )}
        </div>
    );
};

export default SplitLocation;
