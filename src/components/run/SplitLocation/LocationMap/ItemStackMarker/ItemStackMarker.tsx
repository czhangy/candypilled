import ItemMarker from '@/components/run/SplitLocation/LocationMap/ItemStackMarker/ItemMarker/ItemMarker';
import { FieldItem, Game } from '@/lib/static/types';
import styles from './ItemStackMarker.module.scss';

type ItemStackMarkerProps = {
    game: Game;
    // Everything at this spot; they all share its x/y. Only a door has more
    // than one, since two items can't lie on the same ground.
    items: FieldItem[];
};

const ItemStackMarker: React.FC<ItemStackMarkerProps> = ({ game, items }) => {
    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    // Two side by side, more wrapped into two rows.
    const columns = Math.min(
        items.length,
        Math.max(2, Math.ceil(items.length / 2))
    );
    const [{ x, y }] = items;

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            className={styles['item-stack-marker']}
            style={
                {
                    '--x': `${x}%`,
                    '--y': `${y}%`,
                    '--columns': columns,
                } as React.CSSProperties
            }
        >
            {items.map((item) => (
                <ItemMarker game={game} item={item} key={item.slug} />
            ))}
        </div>
    );
};

export default ItemStackMarker;
