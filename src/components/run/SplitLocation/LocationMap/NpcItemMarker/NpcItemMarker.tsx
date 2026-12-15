import Tooltip from '@/components/common/Tooltip/Tooltip';
import ItemTag from '@/components/run/SplitLocation/LocationMap/ItemTag/ItemTag';
import { SPRITE_MARKER_SIZE_BY_GENERATION } from '@/lib/static/constants';
import { Game, NpcItem } from '@/lib/static/types';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import styles from './NpcItemMarker.module.scss';

type NpcItemMarkerProps = {
    game: Game;
    // Everything this one NPC hands over; they all share its x/y.
    items: NpcItem[];
    mapHeight: number;
    mapWidth: number;
};

const NpcItemMarker: React.FC<NpcItemMarkerProps> = ({
    game,
    items,
    mapHeight,
    mapWidth,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    const MAX_TAGS_PER_COLUMN = 4;

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const columnCount = Math.ceil(items.length / MAX_TAGS_PER_COLUMN);
    const rows = Math.ceil(items.length / columnCount);
    const size = SPRITE_MARKER_SIZE_BY_GENERATION[game.generation];
    const [{ x, y }] = items;
    const tags = items.map((item) => ({
        label: ItemHelpers.getPickupLabel(
            game.dataSource,
            item.slug,
            item.count,
            game.generation
        ),
        slug: item.slug,
    }));
    const label = tags.map((tag) => tag.label).join(', ');

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div
            aria-label={label}
            className={styles['npc-item-marker']}
            role="img"
            style={
                {
                    '--x': `${x}%`,
                    '--y': `${y}%`,
                    '--width': `${(size.width / mapWidth) * 100}%`,
                    '--height': `${(size.height / mapHeight) * 100}%`,
                } as React.CSSProperties
            }
        >
            <Tooltip
                className={styles['npc-item-marker__tooltip']}
                position="center"
                text={label}
            >
                {null}
            </Tooltip>
            <span
                className={styles['npc-item-marker__tags']}
                style={{ '--rows': rows } as React.CSSProperties}
            >
                {tags.map((tag) => (
                    <ItemTag
                        game={game}
                        key={tag.slug}
                        slug={tag.slug}
                        text={tag.label}
                    />
                ))}
            </span>
        </div>
    );
};

export default NpcItemMarker;
