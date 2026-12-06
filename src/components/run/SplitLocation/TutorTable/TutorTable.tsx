import Image from 'next/image';
import PanelTable from '@/components/run/SplitLocation/PanelTable/PanelTable';
import { GameDataSource, ShardCost, TutorMove } from '@/lib/static/types';
import MoveHelpers from '@/lib/utils/MoveHelpers';
import styles from './TutorTable.module.scss';

type TutorTableProps = {
    dataSource: GameDataSource;
    tutorMoves: TutorMove[];
};

const TutorTable: React.FC<TutorTableProps> = ({ dataSource, tutorMoves }) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    type Row = {
        name: string;
        shards: ShardCost;
        slug: string;
    };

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
            return moveData
                ? [
                      {
                          name: moveData.name,
                          shards: tutorMove.shards,
                          slug: tutorMove.slug,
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
                {rows.map(({ name, shards, slug }) => (
                    <tr key={slug}>
                        <td>{name}</td>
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
