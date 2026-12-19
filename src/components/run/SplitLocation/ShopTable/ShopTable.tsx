import { Fragment, useState } from 'react';
import Image from 'next/image';
import PanelTable from '@/components/run/SplitLocation/PanelTable/PanelTable';
import { GameDataSource, Shop, ShopCurrency } from '@/lib/static/types';
import ItemHelpers from '@/lib/utils/ItemHelpers';
import PanelGroupRow from './PanelGroupRow/PanelGroupRow';
import styles from './ShopTable.module.scss';

type ShopTableProps = {
    dataSource: GameDataSource;
    shops: Shop[];
};

const ShopTable: React.FC<ShopTableProps> = ({ dataSource, shops }) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    type Row = {
        cost: number;
        name: string;
        slug: string;
        sprite: string;
    };

    const ITEM_ICON_SIZE = 24;

    const CURRENCY_LABELS: Record<Exclude<ShopCurrency, 'money'>, string> = {
        ash: 'Ash',
        coins: 'Coins',
        powder: 'Powder',
    };

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [collapsedShops, setCollapsedShops] = useState<string[]>([]);

    // -------------------------------------------------------------------------
    // COMPUTATIONS
    // -------------------------------------------------------------------------

    const formatCost = (cost: number, currency: ShopCurrency): string =>
        currency === 'money'
            ? `₽${cost.toLocaleString('en-US')}`
            : `${cost.toLocaleString('en-US')} ${CURRENCY_LABELS[currency]}`;

    const getRows = (shop: Shop): Row[] =>
        shop.items.flatMap((shopItem): Row[] => {
            const itemData = ItemHelpers.getHeldItemData(
                dataSource,
                shopItem.slug
            );
            return itemData
                ? [
                      {
                          cost: shopItem.cost,
                          name: itemData.name,
                          slug: shopItem.slug,
                          sprite: itemData.sprite,
                      },
                  ]
                : [];
        });

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleShopToggle = (shopName: string): void => {
        setCollapsedShops((collapsed) =>
            collapsed.includes(shopName)
                ? collapsed.filter((other) => other !== shopName)
                : [...collapsed, shopName]
        );
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <PanelTable label="Shops">
            <colgroup>
                <col className={styles['col-item']} />
                <col className={styles['col-cost']} />
            </colgroup>
            <tbody>
                {shops.map((shop) => {
                    const isCollapsed = collapsedShops.includes(shop.name);

                    return (
                        <Fragment key={shop.name}>
                            <PanelGroupRow
                                isCollapsed={isCollapsed}
                                onToggle={() => handleShopToggle(shop.name)}
                            >
                                {shop.name}
                            </PanelGroupRow>
                            {!isCollapsed &&
                                getRows(shop).map(
                                    ({ cost, name, slug, sprite }) => (
                                        <tr key={slug}>
                                            <td>
                                                <span
                                                    className={
                                                        styles['item-name']
                                                    }
                                                >
                                                    <Image
                                                        alt={name}
                                                        height={ITEM_ICON_SIZE}
                                                        src={sprite}
                                                        width={ITEM_ICON_SIZE}
                                                    />
                                                    {name}
                                                </span>
                                            </td>
                                            <td className={styles.cost}>
                                                {formatCost(
                                                    cost,
                                                    shop.currency
                                                )}
                                            </td>
                                        </tr>
                                    )
                                )}
                        </Fragment>
                    );
                })}
            </tbody>
        </PanelTable>
    );
};

export default ShopTable;
