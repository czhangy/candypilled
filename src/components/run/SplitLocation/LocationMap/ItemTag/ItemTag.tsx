import Image from 'next/image';
import Tooltip from '@/components/common/Tooltip/Tooltip';
import { Game, ItemSlug } from '@/lib/static/types';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import styles from './ItemTag.module.scss';

type ItemTagProps = {
    // A parent marker's own class, to recolor the ring.
    className?: string;
    game: Game;
    slug: ItemSlug;
    text: string;
};

const ItemTag: React.FC<ItemTagProps> = ({ className, game, slug, text }) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const SPRITE_SIZE = 14;

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const sprite = ItemHelpers.getPickupSprite(
        game.dataSource,
        slug,
        game.generation
    );

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        sprite && (
            <Tooltip
                className={[styles['item-tag'], className]
                    .filter(Boolean)
                    .join(' ')}
                position="center"
                text={text}
            >
                <Image
                    alt=""
                    draggable={false}
                    height={SPRITE_SIZE}
                    src={sprite}
                    width={SPRITE_SIZE}
                />
            </Tooltip>
        )
    );
};

export default ItemTag;
