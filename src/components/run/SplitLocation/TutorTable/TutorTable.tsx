import Image from 'next/image';
import PanelTable from '@/components/run/SplitLocation/PanelTable/PanelTable';
import { GameDataSource, ShardCost, TutorMove } from '@/lib/static/types';
import MoveHelpers from '@/lib/utils/MoveHelpers';
import styles from './TutorTable.module.scss';

type TutorTableProps = {
    dataSource: GameDataSource;
    generation: number;
    tutorMoves: TutorMove[];
};

const TutorTable: React.FC<TutorTableProps> = ({
    dataSource,
    generation,
    tutorMoves,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    type Row = {
        name: string;
        shards: ShardCost;
        slug: string;
        type: string;
    };

    const MOVE_ICON_SIZE = 24;

    const SHARD_ICON_SIZE = 32;

    const SHARD_COLORS: (keyof ShardCost)[] = [
        'red',
        'blue',
        'yellow',
        'green',
    ];

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    const rows = tutorMoves
        .flatMap((tutorMove): Row[] => {
            const moveData = MoveHelpers.getMoveData(
                dataSource,
                tutorMove.slug
            );
            const moveValues = MoveHelpers.getMoveForGeneration(
                dataSource,
                tutorMove.slug,
                generation
            );
            return moveData && moveValues
                ? [
                      {
                          name: moveData.name,
                          shards: tutorMove.shards,
                          slug: tutorMove.slug,
                          type: moveValues.type,
                      },
                  ]
                : [];
        })
        .sort((a: Row, b: Row) => a.name.localeCompare(b.name));

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <PanelTable label="Tutors">
            <colgroup>
                <col className={styles['col-move']} />
                <col className={styles['col-cost']} />
            </colgroup>
            <tbody>
                {rows.map(({ name, shards, slug, type }) => (
                    <tr key={slug}>
                        <td>
                            <span className={styles['move-name']}>
                                <Image
                                    alt={`${type} TM`}
                                    height={MOVE_ICON_SIZE}
                                    src={`/items/tm-${type}.png`}
                                    width={MOVE_ICON_SIZE}
                                />
                                {name}
                            </span>
                        </td>
                        <td className={styles.cost}>
                            <span className={styles.shards}>
                                {SHARD_COLORS.filter(
                                    (color) => shards[color] > 0
                                ).map((color) => (
                                    <span className={styles.shard} key={color}>
                                        {shards[color]}×
                                        <Image
                                            alt={`${color} shard`}
                                            height={SHARD_ICON_SIZE}
                                            src={`/items/${color}-shard.png`}
                                            width={SHARD_ICON_SIZE}
                                        />
                                    </span>
                                ))}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </PanelTable>
    );
};

export default TutorTable;
