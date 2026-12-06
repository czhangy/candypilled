import Image from 'next/image';
import TypeBadge from '@/components/common/TypeBadge/TypeBadge';
import { AbilityEntry, PokemonData } from '@/lib/static/types';
import StringHelpers from '@/lib/utils/StringHelpers';
import AbilitiesList from './AbilitiesList/AbilitiesList';
import styles from './PokemonSummary.module.scss';

type PokemonSummaryProps = {
    abilityEntries: AbilityEntry[];
    catchRate?: number;
    catchRateChanged?: boolean;
    interactive: boolean;
    interactiveSpecies: boolean;
    onSelectAbility: (slug: string) => void;
    onSelectSpecies: (slug: string) => void;
    placeholder?: string;
    pokemon?: PokemonData;
    sprite?: string;
    types: string[];
};

const PokemonSummary: React.FC<PokemonSummaryProps> = ({
    abilityEntries,
    catchRate,
    catchRateChanged,
    interactive,
    interactiveSpecies,
    onSelectAbility,
    onSelectSpecies,
    placeholder,
    pokemon,
    sprite,
    types,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const SPRITE_SIZE = 80;
    const TYPE_BADGE_WIDTH = 32;
    const TYPE_BADGE_HEIGHT = 14;
    const GROWTH_RATE_URL =
        'https://bulbapedia.bulbagarden.net/wiki/Experience#Growth_rate';

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    // PokeAPI's genderRate is the female share in eighths; -1 is genderless,
    // which leaves no shares to show.
    const femalePercent = ((pokemon?.genderRate ?? 0) / 8) * 100;
    const genderShares =
        pokemon && pokemon.genderRate >= 0
            ? [
                  { gender: 'male', percent: 100 - femalePercent, symbol: '♂' },
                  { gender: 'female', percent: femalePercent, symbol: '♀' },
              ].filter((share) => share.percent > 0)
            : [];

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleSpeciesClick = (): void => {
        if (!pokemon) return;
        onSelectSpecies(pokemon.slug);
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            className={[styles.content, !pokemon && styles['content--empty']]
                .filter(Boolean)
                .join(' ')}
        >
            {pokemon ? (
                <>
                    <div className={styles.left}>
                        {interactiveSpecies ? (
                            <button
                                className={styles.sprite}
                                onClick={handleSpeciesClick}
                                type="button"
                            >
                                {sprite && (
                                    <Image
                                        alt={pokemon.name}
                                        height={SPRITE_SIZE}
                                        src={sprite}
                                        width={SPRITE_SIZE}
                                    />
                                )}
                            </button>
                        ) : (
                            <div className={styles.sprite}>
                                {sprite && (
                                    <Image
                                        alt={pokemon.name}
                                        height={SPRITE_SIZE}
                                        src={sprite}
                                        width={SPRITE_SIZE}
                                    />
                                )}
                            </div>
                        )}
                        <div className={styles.info}>
                            {interactiveSpecies ? (
                                <button
                                    className={styles.name}
                                    onClick={handleSpeciesClick}
                                    type="button"
                                >
                                    {pokemon.name}
                                </button>
                            ) : (
                                <span className={styles.name}>
                                    {pokemon.name}
                                </span>
                            )}
                            {types.length > 0 && (
                                <div className={styles.types}>
                                    {types.map((type) => (
                                        <TypeBadge
                                            height={TYPE_BADGE_HEIGHT}
                                            key={type}
                                            type={type}
                                            width={TYPE_BADGE_WIDTH}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={styles.right}>
                        <div className={styles['right-top']}>
                            {abilityEntries.length > 0 && (
                                <div className={styles.abilities}>
                                    <span className={styles['abilities-label']}>
                                        Abilities
                                    </span>
                                    <AbilitiesList
                                        entries={abilityEntries}
                                        interactive={interactive}
                                        onSelectAbility={onSelectAbility}
                                    />
                                </div>
                            )}
                        </div>
                        <div className={styles['right-bottom']}>
                            {catchRate !== undefined && (
                                <div className={styles.stat}>
                                    <span
                                        className={[
                                            styles['stat-label'],
                                            catchRateChanged &&
                                                styles['stat-label--changed'],
                                        ]
                                            .filter(Boolean)
                                            .join(' ')}
                                    >
                                        Catch Rate
                                    </span>
                                    <span
                                        className={[
                                            styles['stat-value'],
                                            catchRateChanged &&
                                                styles['stat-value--changed'],
                                        ]
                                            .filter(Boolean)
                                            .join(' ')}
                                    >
                                        {catchRate}
                                    </span>
                                </div>
                            )}
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Exp Curve
                                </span>
                                <a
                                    className={styles['stat-link']}
                                    href={GROWTH_RATE_URL}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    {StringHelpers.toTitleCase(
                                        pokemon.growthRate
                                    )}
                                </a>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Gender
                                </span>
                                <span className={styles['stat-value']}>
                                    {genderShares.length === 0
                                        ? 'Genderless'
                                        : genderShares.map((share) => (
                                              <span
                                                  className={
                                                      styles['gender-share']
                                                  }
                                                  key={share.gender}
                                              >
                                                  {share.percent}%{' '}
                                                  <span
                                                      className={[
                                                          styles.gender,
                                                          styles[
                                                              `gender--${share.gender}`
                                                          ],
                                                      ].join(' ')}
                                                  >
                                                      {share.symbol}
                                                  </span>
                                              </span>
                                          ))}
                                </span>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <span className={styles.placeholder}>{placeholder}</span>
            )}
        </div>
    );
};

export default PokemonSummary;
