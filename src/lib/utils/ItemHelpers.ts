import {
    Game,
    GameDataSource,
    ItemData,
    ItemLocation,
    ItemValuesByGeneration,
} from '@/lib/static/types';
import GenerationHelpers from '@/lib/utils/GenerationHelpers';

export default class ItemHelpers {
    // -------------------------------------------------------------------------
    // PUBLIC
    // -------------------------------------------------------------------------

    /** The held item data for slug in dataSource, or undefined if no held item matches. */
    static getHeldItemData(
        dataSource: GameDataSource,
        slug: string
    ): ItemData | undefined {
        return dataSource.items[slug];
    }

    /** The slug of the held item named name in dataSource, or undefined if none matches. */
    static getHeldItemSlugByName(
        dataSource: GameDataSource,
        name: string
    ): string | undefined {
        return Object.values(dataSource.items).find(
            (item) => item.name === name
        )?.slug;
    }

    /** The sprite path for the held item slug in dataSource, or undefined if no held item matches. */
    static getHeldItemSprite(
        dataSource: GameDataSource,
        slug: string
    ): string | undefined {
        return ItemHelpers.getHeldItemData(dataSource, slug)?.sprite;
    }

    /**
     * Every item in dataSource that exists as of generation and is worth
     * browsing or picking, excluding the recovery, status and X items that
     * are in the data only so trainers' battle items can resolve, key
     * items, mail, loot, medicine other than berries, and TMs/HMs
     * (see getBrowsableTms).
     */
    static getBrowsableItems(
        dataSource: GameDataSource,
        generation: number
    ): ItemData[] {
        return Object.values(dataSource.items).filter(
            (item) =>
                !ItemHelpers.isHidden(item) &&
                ItemHelpers.existsInGeneration(item, generation)
        );
    }

    /** Every TM and HM in dataSource that exists as of generation, each with that generation's sprite. */
    static getBrowsableTms(
        dataSource: GameDataSource,
        generation: number
    ): ItemData[] {
        return Object.values(dataSource.items)
            .filter(
                (item) =>
                    item.category === ItemHelpers.TM_CATEGORY &&
                    ItemHelpers.existsInGeneration(item, generation)
            )
            .map((item) => ({
                ...item,
                sprite: ItemHelpers.resolveSprite(item, generation),
            }));
    }

    /** The sprite path slug had as of generation in dataSource, or undefined if no item matches. */
    static getPickupSprite(
        dataSource: GameDataSource,
        slug: string,
        generation: number
    ): string | undefined {
        const item = ItemHelpers.getHeldItemData(dataSource, slug);
        return item && ItemHelpers.resolveSprite(item, generation);
    }

    /**
     * The name of slug in dataSource, suffixed with "TM"/"HM" for a machine
     * (named after its move alone) and followed by "×count" when count is
     * above 1.
     */
    static getPickupLabel(
        dataSource: GameDataSource,
        slug: string,
        count: number,
        generation: number
    ): string {
        const item = ItemHelpers.getHeldItemData(dataSource, slug);
        const suffix =
            item?.category === ItemHelpers.TM_CATEGORY
                ? ItemHelpers.resolveSprite(item, generation).startsWith(
                      '/items/hm-'
                  )
                    ? ' HM'
                    : ' TM'
                : '';
        const name = `${item?.name ?? slug}${suffix}`;
        return count > 1 ? `${name} ×${count}` : name;
    }

    /**
     * Every location or subarea in game where the item slug can be found,
     * as a pickup or in a shop's stock, in the game's location order. The
     * count sums all pickups in the same place and is 0 when the item is
     * only sold there; isSold says a shop there stocks it. Reads
     * game.locations, so it is independent of split progress.
     */
    static getItemLocations(game: Game, slug: string): ItemLocation[] {
        return game.locations.flatMap((location) => {
            const sources = location.subareas
                ? location.subareas.map((subarea) => ({
                      items: subarea.items,
                      name: `${location.name} (${subarea.name})`,
                      shops: subarea.shops,
                  }))
                : [
                      {
                          items: location.items,
                          name: location.name,
                          shops: location.shops,
                      },
                  ];

            return sources.flatMap(({ items, name, shops }) => {
                // Gendered entries are one pickup at two spots, so only one
                // gender's is counted.
                const count = (items ?? [])
                    .filter(
                        (item) =>
                            item.slug === slug &&
                            !('gender' in item && item.gender === 'female') &&
                            (!('game' in item) || item.game === game.name)
                    )
                    .reduce((total, item) => total + item.count, 0);
                const isSold = (shops ?? []).some((shop) =>
                    shop.items.some((item) => item.slug === slug)
                );

                return count > 0 || isSold
                    ? [{ count, isSold, locationName: location.name, name }]
                    : [];
            });
        });
    }

    /** Whether slug in dataSource is curated as a dangerous held item. */
    static isDangerousItem(dataSource: GameDataSource, slug: string): boolean {
        return (
            ItemHelpers.getHeldItemData(dataSource, slug)?.isDangerous ?? false
        );
    }

    /** The values slug had as of generation in dataSource, or undefined if no held item matches. */
    static getHeldItemForGeneration(
        dataSource: GameDataSource,
        slug: string,
        generation: number
    ): ItemValuesByGeneration | undefined {
        const item = ItemHelpers.getHeldItemData(dataSource, slug);
        if (!item) return undefined;

        return GenerationHelpers.resolveGeneration(
            item.valuesByGeneration,
            generation
        );
    }

    // -------------------------------------------------------------------------
    // PRIVATE
    // -------------------------------------------------------------------------

    private static readonly TM_CATEGORY = 'all-machines';

    private static readonly HIDDEN_CATEGORIES = [
        ItemHelpers.TM_CATEGORY,
        'all-mail',
        'event-items',
        'gameplay',
        'healing',
        'loot',
        'medicine',
        'plot-advancement',
        'stat-boosts',
        'status-cures',
    ];

    // Medicine is hidden except for its berries, which are browsable.
    private static isHidden(item: ItemData): boolean {
        return (
            ItemHelpers.HIDDEN_CATEGORIES.includes(item.category) &&
            !(item.category === 'medicine' && item.slug.endsWith('-berry'))
        );
    }

    private static resolveSprite(item: ItemData, generation: number): string {
        return (
            GenerationHelpers.resolveGeneration(
                item.valuesByGeneration,
                generation
            )?.sprite ?? item.sprite
        );
    }

    private static existsInGeneration(
        item: ItemData,
        generation: number
    ): boolean {
        return (
            item.introducedInGeneration <= generation &&
            (item.removedInGeneration === undefined ||
                generation < item.removedInGeneration)
        );
    }
}
