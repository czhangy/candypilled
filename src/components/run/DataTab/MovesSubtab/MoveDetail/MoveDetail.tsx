import CategoryBadge from '@/components/common/CategoryBadge/CategoryBadge';
import TypeBadge from '@/components/common/TypeBadge/TypeBadge';
import { GameDataSource, MoveAiRule } from '@/lib/static/types';
import MoveHelpers from '@/lib/utils/MoveHelpers';
import styles from './MoveDetail.module.scss';

type MoveDetailProps = {
    aiRoutines: MoveAiRule[] | undefined;
    dataSource: GameDataSource;
    generation: number;
    moveSlug: string;
};

const MoveDetail: React.FC<MoveDetailProps> = ({
    aiRoutines,
    dataSource,
    generation,
    moveSlug,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const BADGE_WIDTH = 40;
    const BADGE_HEIGHT = 18;

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const moveData = MoveHelpers.getMoveData(dataSource, moveSlug);
    const values = MoveHelpers.getMoveForGeneration(
        dataSource,
        moveSlug,
        generation
    );
    const changes = MoveHelpers.getMoveChanges(
        dataSource,
        moveSlug,
        generation
    );
    const category = MoveHelpers.getMoveCategory(
        dataSource,
        moveSlug,
        generation
    );

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div className={styles['move-detail']}>
            <div className={styles.header}>Details</div>
            <div className={styles.content}>
                {moveData && values && category && (
                    <>
                        <div className={styles.top}>
                            <span className={styles.name}>{moveData.name}</span>
                            {values.description && (
                                <p className={styles.description}>
                                    {values.description}
                                </p>
                            )}
                        </div>
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Type
                                </span>
                                <TypeBadge
                                    height={BADGE_HEIGHT}
                                    type={values.type}
                                    width={BADGE_WIDTH}
                                />
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Category
                                </span>
                                <CategoryBadge
                                    category={category}
                                    height={BADGE_HEIGHT}
                                    width={BADGE_WIDTH}
                                />
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Power
                                </span>
                                <span className={styles['stat-value']}>
                                    {values.power ?? '—'}
                                </span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Accuracy
                                </span>
                                <span className={styles['stat-value']}>
                                    {values.accuracy !== null
                                        ? `${values.accuracy}%`
                                        : '—'}
                                </span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>PP</span>
                                <span className={styles['stat-value']}>
                                    {values.pp}
                                </span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles['stat-label']}>
                                    Contact
                                </span>
                                <span className={styles['stat-value']}>
                                    {values.makesContact ? 'Yes' : 'No'}
                                </span>
                            </div>
                            {moveData.priority !== 0 && (
                                <div className={styles.stat}>
                                    <span className={styles['stat-label']}>
                                        Priority
                                    </span>
                                    <span className={styles['stat-value']}>
                                        {moveData.priority > 0
                                            ? `+${moveData.priority}`
                                            : moveData.priority}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className={styles.effect}>
                            <span className={styles['effect-label']}>
                                Effect
                            </span>
                            <p className={styles['effect-text']}>
                                {values.effect}
                                {values.effectChance !== null &&
                                    ` (${values.effectChance}% chance)`}
                            </p>
                        </div>
                        {changes && changes.length > 0 && (
                            <div className={styles.changes}>
                                <span className={styles['changes-label']}>
                                    Changes
                                </span>
                                <ul className={styles['changes-list']}>
                                    {changes.map((change) => (
                                        <li key={change.label}>
                                            <span
                                                className={
                                                    styles['change-label']
                                                }
                                            >
                                                {change.label}
                                            </span>
                                            <span
                                                className={
                                                    styles['change-value']
                                                }
                                            >
                                                {change.label === 'Type' ? (
                                                    <>
                                                        <TypeBadge
                                                            height={
                                                                BADGE_HEIGHT
                                                            }
                                                            type={
                                                                change.before ??
                                                                ''
                                                            }
                                                            width={BADGE_WIDTH}
                                                        />
                                                        <span
                                                            className={
                                                                styles.arrow
                                                            }
                                                        >
                                                            →
                                                        </span>
                                                        <TypeBadge
                                                            height={
                                                                BADGE_HEIGHT
                                                            }
                                                            type={change.after}
                                                            width={BADGE_WIDTH}
                                                        />
                                                    </>
                                                ) : change.before ? (
                                                    `${change.before} → ${change.after}`
                                                ) : (
                                                    change.after
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {aiRoutines && (
                            <div className={styles.ai}>
                                <span className={styles['ai-label']}>AI</span>
                                <ul className={styles['ai-list']}>
                                    {aiRoutines.map((routine) => (
                                        <li key={routine.flag}>
                                            <span className={styles['ai-flag']}>
                                                {routine.flag}
                                            </span>
                                            <ul
                                                className={styles['ai-details']}
                                            >
                                                {routine.details.map(
                                                    (detail) => (
                                                        <li key={detail}>
                                                            {detail}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default MoveDetail;
