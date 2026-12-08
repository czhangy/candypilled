import Tooltip from '@/components/common/Tooltip/Tooltip';
import ItemTag from '@/components/run/SplitLocation/LocationMap/ItemTag/ItemTag';
import CrownIcon from '@/lib/icons/CrownIcon';
import DoubleExclamationMarkIcon from '@/lib/icons/DoubleExclamationMarkIcon';
import ExclamationMarkIcon from '@/lib/icons/ExclamationMarkIcon';
import SkullIcon from '@/lib/icons/SkullIcon';
import { SPRITE_MARKER_SIZE_BY_GENERATION } from '@/lib/static/constants';
import { BattleMetadata } from '@/lib/static/enums';
import { Battle, BattleRewardItem, Game } from '@/lib/static/types';
import BattleHelpers from '@/lib/utils/BattleHelpers';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import NotesHelpers from '@/lib/utils/NotesHelpers';
import PersonalBestHelpers from '@/lib/utils/PersonalBestHelpers';
import styles from './TrainerMarker.module.scss';

type TrainerMarkerProps = {
    game: Game;
    isSelected: boolean;
    mapHeight: number;
    mapWidth: number;
    onClick: (trainer: Battle) => void;
    rewardItems: BattleRewardItem[];
    trainer: Battle;
};

const TrainerMarker: React.FC<TrainerMarkerProps> = ({
    game,
    isSelected,
    mapHeight,
    mapWidth,
    onClick,
    rewardItems,
    trainer,
}) => {
    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const defaultSize = SPRITE_MARKER_SIZE_BY_GENERATION[game.generation];
    const width = ((trainer.customWidth ?? defaultSize.width) / mapWidth) * 100;
    const height =
        ((trainer.customHeight ?? defaultSize.height) / mapHeight) * 100;
    const fullName = BattleHelpers.getFullName(trainer, game);
    const metadata = game.battles[trainer.battleKey]?.metadata ?? [];
    const isBoss = metadata.includes(BattleMetadata.Boss);
    const isMiniboss = metadata.includes(BattleMetadata.Miniboss);
    const wipeCount = NotesHelpers.getWipeCount(game, trainer.battleKey);
    const isPersonalBest =
        !PersonalBestHelpers.hasClearedGame(game) &&
        PersonalBestHelpers.get(game).battleKey === trainer.battleKey;

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleClick = (): void => {
        onClick(trainer);
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <button
            aria-label={fullName}
            aria-pressed={isSelected}
            className={[
                styles['trainer-marker'],
                !isPersonalBest &&
                    isMiniboss &&
                    styles['trainer-marker--miniboss'],
                !isPersonalBest && isBoss && styles['trainer-marker--boss'],
                isPersonalBest && styles['trainer-marker--personal-best'],
                isSelected && styles['trainer-marker--selected'],
            ]
                .filter(Boolean)
                .join(' ')}
            onClick={handleClick}
            style={
                {
                    '--x': `${trainer.x}%`,
                    '--y': `${trainer.y}%`,
                    '--width': `${width}%`,
                    '--height': `${height}%`,
                } as React.CSSProperties
            }
            type="button"
        >
            <Tooltip
                className={styles['trainer-marker__tooltip']}
                position="center"
                text={fullName}
            >
                {null}
            </Tooltip>
            {isPersonalBest && (
                <span className={styles['trainer-marker__annotation']}>
                    <CrownIcon />
                </span>
            )}
            {!isPersonalBest && isBoss && (
                <span className={styles['trainer-marker__annotation']}>
                    <DoubleExclamationMarkIcon />
                </span>
            )}
            {!isPersonalBest && !isBoss && isMiniboss && (
                <span className={styles['trainer-marker__annotation']}>
                    <ExclamationMarkIcon />
                </span>
            )}
            {rewardItems.length > 0 && (
                <span className={styles['trainer-marker__rewards']}>
                    {rewardItems.map((item) => (
                        <ItemTag
                            className={styles['trainer-marker__reward']}
                            game={game}
                            key={item.slug}
                            slug={item.slug}
                            text={ItemHelpers.getPickupLabel(
                                game.dataSource,
                                item.slug,
                                item.count,
                                game.generation
                            )}
                        />
                    ))}
                </span>
            )}
            {wipeCount > 0 && (
                <span className={styles['trainer-marker__wipe-badge']}>
                    <SkullIcon />
                    {wipeCount}
                </span>
            )}
        </button>
    );
};

export default TrainerMarker;
