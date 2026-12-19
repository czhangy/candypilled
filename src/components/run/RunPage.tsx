'use client';

import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    notFound,
    usePathname,
    useRouter,
    useSearchParams,
} from 'next/navigation';
import GenderSelectModal from '@/components/common/GenderSelectModal/GenderSelectModal';
import StarterSelectModal from '@/components/common/StarterSelectModal/StarterSelectModal';
import Tabs from '@/components/common/Tabs/Tabs';
import {
    AreaRef,
    CaughtPokemon,
    Game,
    PokemonSlug,
    SaveImport,
} from '@/lib/static/types';
import ArrayHelpers from '@/lib/utils/ArrayHelpers';
import PokemonHelpers from '@/lib/utils/PokemonHelpers';
import RunHelpers from '@/lib/utils/RunHelpers';
import RunImportHelpers from '@/lib/utils/RunImportHelpers';
import SplitHelpers from '@/lib/utils/SplitHelpers';
import TrainerHelpers from '@/lib/utils/TrainerHelpers';
import BoxTab from './BoxTab/BoxTab';
import ImportSaveModal from './BoxTab/ImportSaveModal/ImportSaveModal';
import CalcTab from './CalcTab/CalcTab';
import DataTab from './DataTab/DataTab';
import HallOfFameTab from './HallOfFameTab/HallOfFameTab';
import LocationsTab from './LocationsTab/LocationsTab';
import ResourcesTab from './ResourcesTab/ResourcesTab';
import styles from './RunPage.module.scss';
import SplitHeader from './SplitHeader/SplitHeader';
import SplitTab from './SplitTab/SplitTab';

type RunPageProps = {
    game: Game;
};

const RunPage: React.FC<RunPageProps> = ({ game }) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const TABS = [
        { id: 'split', label: 'Splits' },
        { id: 'locations', label: 'Locations' },
        { id: 'box', label: 'Box' },
        { id: 'data', label: 'Data' },
        { id: 'calc', label: 'Calc' },
        { id: 'resources', label: 'Resources' },
        { id: 'hof', label: 'Hall of Fame' },
    ];

    const DEFAULT_SUBTAB = 'pokedex';

    const TAB_QUERY_PARAMS: Record<string, string[]> = {
        box: ['pokemon'],
        data: ['subtab', 'species', 'move', 'ability', 'item'],
        locations: ['location'],
    };

    const DEFAULT_WIPE_MESSAGES = [
        'Run it back.',
        'Unlucky.',
        'Go again.',
        'Next attempt is PB, trust.',
        "Next one's the run.",
    ];

    // -------------------------------------------------------------------------
    // HOOKS
    // -------------------------------------------------------------------------

    const gameRuns = useSyncExternalStore(
        RunHelpers.subscribe,
        RunHelpers.getSnapshot,
        RunHelpers.getServerSnapshot
    );

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const stickyHeaderRef = useRef<HTMLDivElement>(null);
    const importButtonRef = useRef<HTMLButtonElement>(null);

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [isGenderSelectOpen, setIsGenderSelectOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [isStarterSelectOpen, setIsStarterSelectOpen] = useState(false);
    const [selectedGender, setSelectedGender] = useState<
        'male' | 'female' | undefined
    >(undefined);
    const [stickyHeaderHeight, setStickyHeaderHeight] = useState(0);
    const [isImportScrolledOut, setIsImportScrolledOut] = useState(false);

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const activeSubtab = searchParams.get('subtab') ?? DEFAULT_SUBTAB;
    const selectedMove = searchParams.get('move') ?? undefined;
    const selectedAbility = searchParams.get('ability') ?? undefined;
    const selectedItem = searchParams.get('item') ?? undefined;
    const selectedPokemon = searchParams.get('pokemon') ?? undefined;
    const selectedSpecies = searchParams.get('species') ?? undefined;
    const selectedBattle = searchParams.get('battle') ?? undefined;
    const selectedLocationName = searchParams.get('location') ?? undefined;
    const selectedSubareaName = searchParams.get('subarea') ?? undefined;
    const sourceLocationName = searchParams.get('from');
    const transitionSource: AreaRef | undefined = sourceLocationName
        ? {
              location: sourceLocationName,
              subarea: searchParams.get('fromSubarea') ?? undefined,
          }
        : undefined;

    const wipeMessage = ArrayHelpers.pickRandom([
        ...DEFAULT_WIPE_MESSAGES,
        ...game.wipeMessages,
    ]);

    const run = gameRuns.find((gameRun) => gameRun.gameName === game.name)?.run;
    const isRunLoaded = !!run;

    const isHallOfFameUnlocked = !!(
        run && SplitHelpers.isGameComplete(game, run.completedSplits)
    );

    const activeTab =
        searchParams.get('tab') ?? (isHallOfFameUnlocked ? 'hof' : TABS[0].id);

    const runSplitName = run
        ? SplitHelpers.getCurrentSplitName(game, run.completedSplits)
        : null;

    const currentSplitName = run
        ? (game.splits.find((split) => split.name === searchParams.get('split'))
              ?.name ?? runSplitName)
        : null;

    const visibleTabs = TABS.filter((tab) => {
        if (tab.id === 'hof') return isHallOfFameUnlocked;
        if (tab.id === 'resources') return !!game.resources?.length;
        return true;
    });

    // -------------------------------------------------------------------------
    // COMPUTATIONS
    // -------------------------------------------------------------------------

    const updateQueryParams = (
        updates: Record<string, string | undefined>
    ): void => {
        const params = new URLSearchParams(searchParams.toString());
        Object.entries(updates).forEach(([key, value]) => {
            if (value === undefined) {
                params.delete(key);
            } else {
                params.set(key, value);
            }
        });
        router.replace(`${pathname}?${params.toString()}`, {
            scroll: false,
        });
    };

    // -------------------------------------------------------------------------
    // EFFECTS
    // -------------------------------------------------------------------------

    useLayoutEffect(() => {
        const measure = (): void => {
            if (stickyHeaderRef.current) {
                setStickyHeaderHeight(
                    stickyHeaderRef.current.getBoundingClientRect().height
                );
            }
        };

        measure();

        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [activeTab, run?.wipe]);

    useEffect(() => {
        const button = importButtonRef.current;
        if (!button) {
            return;
        }
        const observer = new IntersectionObserver(
            (entries: IntersectionObserverEntry[]) => {
                setIsImportScrolledOut(!entries[0].isIntersecting);
            }
        );
        observer.observe(button);
        return () => observer.disconnect();
    }, [isRunLoaded]);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleTabChange = (id: string): void => {
        const updates: Record<string, string | undefined> = { tab: id };
        Object.values(TAB_QUERY_PARAMS).forEach((params) => {
            params.forEach((param) => {
                updates[param] = undefined;
            });
        });
        updateQueryParams(updates);
    };

    const handleSubtabChange = (id: string): void => {
        updateQueryParams({
            ability: undefined,
            item: undefined,
            move: undefined,
            species: undefined,
            subtab: id,
        });
    };

    const handleMoveSelect = (slug: string): void => {
        updateQueryParams({ move: slug });
    };

    const handleMoveLinkClick = (slug: string): void => {
        router.push(
            `${pathname}?tab=data&subtab=moves&move=${encodeURIComponent(slug)}`
        );
    };

    const handleSpeciesLinkClick = (slug: string): void => {
        router.push(
            `${pathname}?tab=data&subtab=pokedex&species=${encodeURIComponent(
                slug
            )}`
        );
    };

    const handleAbilitySelect = (slug: string): void => {
        updateQueryParams({ ability: slug });
    };

    const handleItemSelect = (slug: string): void => {
        updateQueryParams({ item: slug });
    };

    const handleSpeciesSelect = (slug: string): void => {
        updateQueryParams({ species: slug });
    };

    const handlePokemonSelect = (location: string): void => {
        updateQueryParams({ pokemon: location });
    };

    const handleLocationNameSelect = (locationName: string): void => {
        updateQueryParams({
            from: undefined,
            fromSubarea: undefined,
            location: locationName,
            subarea: undefined,
        });
    };

    const handlePokemonDeselect = (): void => {
        updateQueryParams({ pokemon: undefined });
    };

    const handleBattleSelect = (battleKey: string): void => {
        updateQueryParams({ battle: battleKey });
    };

    const handleTrainerLinkClick = (battleKey: string): void => {
        router.push(
            `${pathname}?tab=calc&battle=${encodeURIComponent(battleKey)}`
        );
    };

    const handleTransitionSelect = (
        destination: AreaRef,
        source: AreaRef | undefined
    ): void => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('tab', 'locations');
        params.set('location', destination.location);
        const optionalParams: Record<string, string | undefined> = {
            from: source?.location,
            fromSubarea: source?.subarea,
            subarea: destination.subarea,
        };
        Object.entries(optionalParams).forEach(([key, value]) => {
            if (value) {
                params.set(key, value);
            } else {
                params.delete(key);
            }
        });
        params.delete('battle');
        params.delete('pokemon');
        params.delete('subtab');
        params.delete('move');
        params.delete('ability');
        params.delete('item');
        params.delete('species');

        router.push(`${pathname}?${params.toString()}`);
    };

    const handleLocationSelect = (locationName: string): void => {
        handleTransitionSelect({ location: locationName }, undefined);
    };

    const handleAbilityLinkClick = (slug: string): void => {
        router.push(
            `${pathname}?tab=data&subtab=abilities&ability=${encodeURIComponent(
                slug
            )}`
        );
    };

    const handleItemLinkClick = (slug: string): void => {
        router.push(
            `${pathname}?tab=data&subtab=items&item=${encodeURIComponent(slug)}`
        );
    };

    const handleSplitSelect = (splitName: string): void => {
        updateQueryParams({ split: splitName });
        window.scrollTo({ top: 0 });
    };

    const handleSplitToggleComplete = async (
        splitName: string
    ): Promise<void> => {
        if (!run) return;

        const wasCompleted = run.completedSplits.includes(splitName);
        const splitIndex = game.splits.findIndex(
            (split) => split.name === splitName
        );

        const completedSplits = wasCompleted
            ? run.completedSplits.filter((name) => name !== splitName)
            : [
                  ...new Set([
                      ...run.completedSplits,
                      ...game.splits
                          .slice(0, splitIndex + 1)
                          .map((split) => split.name),
                  ]),
              ];

        await RunHelpers.saveRun(game, { ...run, completedSplits });

        if (
            !wasCompleted &&
            SplitHelpers.isGameComplete(game, completedSplits)
        ) {
            updateQueryParams({ tab: 'hof' });
            window.scrollTo({ top: 0 });
        }
    };

    const handleRespawnClick = (): void => {
        setIsGenderSelectOpen(true);
    };

    const handleGenderSelectClose = (): void => {
        setIsGenderSelectOpen(false);
    };

    const handleRespawnGenderSelect = (gender: 'male' | 'female'): void => {
        setSelectedGender(gender);
        setIsGenderSelectOpen(false);
        setIsStarterSelectOpen(true);
    };

    const handleStarterSelectClose = (): void => {
        setIsStarterSelectOpen(false);
    };

    const handleRespawnStarterSelect = async (
        starter: CaughtPokemon
    ): Promise<void> => {
        if (!run || !selectedGender) return;

        await RunHelpers.saveRun(
            game,
            RunHelpers.buildNewAttempt(run, starter, selectedGender)
        );
        setIsStarterSelectOpen(false);
        setSelectedGender(undefined);
        router.replace(pathname);
        window.scrollTo({ top: 0 });
    };

    const handleImportClick = (): void => {
        setIsImportModalOpen(true);
    };

    const handleCloseImportModal = (): void => {
        setIsImportModalOpen(false);
    };

    const handleImportSave = async (
        importedPokemon: CaughtPokemon[],
        importedCompletedSplits: string[],
        importedGender: 'male' | 'female',
        importedStarter: PokemonSlug,
        saveImport: SaveImport
    ): Promise<void> => {
        if (!run) return;

        await RunHelpers.saveRun(
            game,
            RunImportHelpers.mergeImport(
                run,
                importedPokemon,
                importedCompletedSplits,
                importedGender,
                importedStarter,
                saveImport
            )
        );
        handlePokemonDeselect();
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    if (!run) {
        notFound();
    }

    return (
        <div
            className={styles['run-page']}
            style={
                {
                    '--accent-color': game.accentColor,
                    ...(game.textContrastColor && {
                        '--button-text-color': game.textContrastColor,
                    }),
                } as React.CSSProperties
            }
        >
            <Link className={styles.back} href="/runs">
                ← Runs
            </Link>
            <div className={styles['title-row']}>
                <div className={styles['title-group']}>
                    <h1 className={styles.title}>
                        Pokémon {game.name} — Attempt #{run.attempt}
                    </h1>
                    <div className={styles.sprites}>
                        <Image
                            alt={`${run.gender} protagonist`}
                            className={styles.gender}
                            height={32}
                            src={TrainerHelpers.getOverworldSprite(
                                { trainerClass: game.genders[run.gender] },
                                game.version
                            )}
                            width={32}
                        />
                        <Image
                            alt={`${run.starter} starter`}
                            className={styles.starter}
                            height={30}
                            src={PokemonHelpers.getBoxSprite(run.starter)}
                            width={40}
                        />
                    </div>
                </div>
                <div className={styles.actions}>
                    {run.lastImport && (
                        <span className={styles['last-import']}>
                            {run.lastImport.fileName} ·{' '}
                            {new Date(run.lastImport.importedAt).toLocaleString(
                                [],
                                {
                                    dateStyle: 'short',
                                    timeStyle: 'short',
                                }
                            )}
                        </span>
                    )}
                    <button
                        className={styles.import}
                        onClick={handleImportClick}
                        ref={importButtonRef}
                        type="button"
                    >
                        Import
                    </button>
                    {run.wipe && (
                        <button
                            className={styles.wipe}
                            onClick={handleRespawnClick}
                            type="button"
                        >
                            RESPAWN
                        </button>
                    )}
                </div>
            </div>
            {run.wipe ? (
                <div className={styles['wipe-message']}>
                    <p className={styles['wipe-text']}>{wipeMessage}</p>
                </div>
            ) : (
                <>
                    <div
                        className={`${styles['sticky-header']} ${isImportScrolledOut ? styles['sticky-header--stuck'] : ''}`}
                        ref={stickyHeaderRef}
                    >
                        {activeTab === 'split' && (
                            <SplitHeader
                                completedSplits={run.completedSplits}
                                currentSplitName={currentSplitName}
                                game={game}
                                gender={run.gender}
                                onSelectSplit={handleSplitSelect}
                            />
                        )}
                        <Tabs
                            activeTab={activeTab}
                            className={styles.tabs}
                            onTabChange={handleTabChange}
                            tabs={visibleTabs}
                        />
                    </div>
                    {activeTab === 'split' && (
                        <SplitTab
                            currentSplitName={currentSplitName}
                            game={game}
                            onSelectAbility={handleAbilityLinkClick}
                            onSelectBattleMarker={handleBattleSelect}
                            onSelectItem={handleItemLinkClick}
                            onSelectLocation={handleLocationSelect}
                            onSelectMove={handleMoveLinkClick}
                            onSelectSpecies={handleSpeciesLinkClick}
                            onSelectSplit={handleSplitSelect}
                            onSelectTrainer={handleTrainerLinkClick}
                            onSelectTransition={handleTransitionSelect}
                            onToggleSplitComplete={handleSplitToggleComplete}
                            run={run}
                            selectedBattleKey={selectedBattle}
                            stickyOffset={stickyHeaderHeight}
                        />
                    )}
                    {activeTab === 'locations' && (
                        <LocationsTab
                            game={game}
                            onSelectAbility={handleAbilityLinkClick}
                            onSelectBattleMarker={handleBattleSelect}
                            onSelectItem={handleItemLinkClick}
                            onSelectLocation={handleLocationSelect}
                            onSelectLocationName={handleLocationNameSelect}
                            onSelectMove={handleMoveLinkClick}
                            onSelectSpecies={handleSpeciesLinkClick}
                            onSelectTrainer={handleTrainerLinkClick}
                            onSelectTransition={handleTransitionSelect}
                            run={run}
                            selectedBattleKey={selectedBattle}
                            selectedLocationName={selectedLocationName}
                            selectedSubareaName={selectedSubareaName}
                            stickyOffset={stickyHeaderHeight}
                            transitionSource={transitionSource}
                        />
                    )}
                    {activeTab === 'box' && (
                        <BoxTab
                            game={game}
                            onDeselectPokemon={handlePokemonDeselect}
                            onSelectAbility={handleAbilityLinkClick}
                            onSelectItem={handleItemLinkClick}
                            onSelectLocation={handleLocationSelect}
                            onSelectMove={handleMoveLinkClick}
                            onSelectPokemon={handlePokemonSelect}
                            onSelectSpecies={handleSpeciesLinkClick}
                            run={run}
                            selectedPokemon={selectedPokemon}
                        />
                    )}
                    {activeTab === 'data' && (
                        <DataTab
                            activeSubtab={activeSubtab}
                            game={game}
                            onSelectAbility={handleAbilitySelect}
                            onSelectAbilityLink={handleAbilityLinkClick}
                            onSelectItem={handleItemSelect}
                            onSelectLocation={handleLocationSelect}
                            onSelectMove={handleMoveSelect}
                            onSelectMoveLink={handleMoveLinkClick}
                            onSelectSpecies={handleSpeciesSelect}
                            onSubtabChange={handleSubtabChange}
                            run={run}
                            selectedAbility={selectedAbility}
                            selectedItem={selectedItem}
                            selectedMove={selectedMove}
                            selectedSpecies={selectedSpecies}
                        />
                    )}
                    {activeTab === 'calc' && (
                        <CalcTab
                            game={game}
                            onSelectBattle={handleBattleSelect}
                            onSelectSpecies={handleSpeciesLinkClick}
                            run={run}
                            selectedBattle={selectedBattle}
                        />
                    )}
                    {activeTab === 'hof' && isHallOfFameUnlocked && (
                        <HallOfFameTab game={game} run={run} />
                    )}
                    {activeTab === 'resources' && <ResourcesTab game={game} />}
                </>
            )}
            {isImportModalOpen && (
                <ImportSaveModal
                    accentColor={game.accentColor}
                    buttonTextColor={game.textContrastColor}
                    game={game}
                    onClose={handleCloseImportModal}
                    onSubmit={handleImportSave}
                />
            )}
            {isGenderSelectOpen && (
                <GenderSelectModal
                    game={game}
                    onClose={handleGenderSelectClose}
                    onSelect={handleRespawnGenderSelect}
                />
            )}
            {isStarterSelectOpen && (
                <StarterSelectModal
                    game={game}
                    onClose={handleStarterSelectClose}
                    onSelect={handleRespawnStarterSelect}
                />
            )}
        </div>
    );
};

export default RunPage;
