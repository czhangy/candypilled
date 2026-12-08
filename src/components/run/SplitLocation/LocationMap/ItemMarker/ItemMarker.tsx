import Image from 'next/image';
import Tooltip from '@/components/common/Tooltip/Tooltip';
import { FieldItem, Game } from '@/lib/static/types';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import styles from './ItemMarker.module.scss';

type ItemMarkerProps = {
    game: Game;
    item: FieldItem;
};

const ItemMarker: React.FC<ItemMarkerProps> = ({ game, item }) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const SPRITE_SIZE = 20;

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const sprite = ItemHelpers.getPickupSprite(
        game.dataSource,
        item.slug,
        game.generation
    );
    const label = ItemHelpers.getPickupLabel(
        game.dataSource,
        item.slug,
        item.count,
        game.generation
    );

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            aria-label={label}
            className={[
                styles['item-marker'],
                item.hidden && styles['item-marker--hidden'],
            ]
                .filter(Boolean)
                .join(' ')}
            role="img"
            style={
                {
                    '--x': `${item.x}%`,
                    '--y': `${item.y}%`,
                } as React.CSSProperties
            }
        >
            {sprite && (
                <Image
                    alt=""
                    className={styles['item-marker__sprite']}
                    draggable={false}
                    height={SPRITE_SIZE}
                    src={sprite}
                    width={SPRITE_SIZE}
                />
            )}
            <Tooltip
                className={styles['item-marker__tooltip']}
                position="center"
                text={label}
            >
                {null}
            </Tooltip>
        </div>
    );
};

export default ItemMarker;
