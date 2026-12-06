'use client';

import { useState } from 'react';
import Modal from '@/components/common/Modal/Modal';
import PokedexTile from '@/components/run/SplitLocation/PokedexTile/PokedexTile';
import { Nature, PokemonStatus } from '@/lib/static/enums';
import {
    AbilitySlug,
    CaughtPokemon,
    Game,
    PokemonSlug,
} from '@/lib/static/types';
import EncounterHelpers from '@/lib/utils/EncounterHelpers';
import PokemonHelpers from '@/lib/utils/PokemonHelpers';
import StarterSelect from './StarterSelect/StarterSelect';
import styles from './StarterSelectModal.module.scss';

type StarterSelectModalProps = {
    game: Game;
    onClose: () => void;
    onSelect: (starter: CaughtPokemon) => void;
};

const StarterSelectModal: React.FC<StarterSelectModalProps> = ({
    game,
    onClose,
    onSelect,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    // Matches the in-game starting level for starters.
    const STARTER_LEVEL = 5;

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [activeStarter, setActiveStarter] = useState<string>(
        game.starters[0]
    );
    const [speciesOverride, setSpeciesOverride] = useState<string | undefined>(
        undefined
    );

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const variant = game.pokemonAssetFolder ?? game.version;
    const starterLocation = EncounterHelpers.getStarterLocationName(game);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleStarterSelect = (starter: string): void => {
        setActiveStarter(starter);
        setSpeciesOverride(undefined);
    };

    const handleSelectSpecies = (species: string): void => {
        setSpeciesOverride(species);
    };

    const handleSelectAbility = (): void => {};

    const handleSelectLocation = (): void => {};

    const handleSelectMove = (): void => {};

    const handleSelectSpeciesLink = (): void => {};

    const handleSelectClick = (): void => {
        onSelect({
            ability: (PokemonHelpers.getPokemonAbilities(
                game.dataSource,
                activeStarter,
                game.generation
            )?.slot1 ?? '') as AbilitySlug,
            evs: undefined,
            gender: PokemonHelpers.isGenderless(game.dataSource, activeStarter)
                ? 'genderless'
                : (PokemonHelpers.getFixedGender(
                      game.dataSource,
                      activeStarter
                  ) ?? 'male'),
            ivs: 0,
            level: STARTER_LEVEL,
            location: starterLocation,
            moves: PokemonHelpers.getMovesAtLevel(
                game.dataSource,
                activeStarter,
                game.version,
                STARTER_LEVEL
            ),
            nature: Nature.Adamant,
            slug: activeStarter as PokemonSlug,
            status: PokemonStatus.Alive,
        });
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <Modal
            accentColor={game.accentColor}
            buttonTextColor={game.textContrastColor}
            maxWidth="41rem"
            onClose={onClose}
            title="Choose your starter"
        >
            {() => (
                <div className={styles['starter-select-modal']}>
                    <div className={styles.columns}>
                        <div className={styles['starter-column']}>
                            <StarterSelect
                                dataSource={game.dataSource}
                                onSelect={handleStarterSelect}
                                selected={activeStarter}
                                starters={game.starters}
                                variant={variant}
                            />
                        </div>
                        <PokedexTile
                            game={game}
                            generation={game.generation}
                            mode="choose"
                            onSelectAbility={handleSelectAbility}
                            onSelectLocation={handleSelectLocation}
                            onSelectMove={handleSelectMove}
                            onSelectSpecies={handleSelectSpecies}
                            onSelectSpeciesLink={handleSelectSpeciesLink}
                            originalSpecies={activeStarter}
                            species={speciesOverride ?? activeStarter}
                            usedLocations={[]}
                            variant={variant}
                        />
                    </div>
                    <div className={styles.footer}>
                        <button
                            className={styles.select}
                            onClick={handleSelectClick}
                            type="button"
                        >
                            SELECT
                        </button>
                    </div>
                </div>
            )}
        </Modal>
    );
};

export default StarterSelectModal;
