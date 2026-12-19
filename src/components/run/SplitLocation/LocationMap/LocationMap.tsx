'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image, { StaticImageData } from 'next/image';
import { MapAnchor } from '@/lib/static/enums';
import {
    Battle,
    BattleRewardItem,
    FieldItem,
    Game,
    LocationItem,
    MapTransition,
    NpcItem,
} from '@/lib/static/types';
import BattleHelpers from '@/lib/utils/BattleHelpers';
import SettingsHelpers from '@/lib/utils/SettingsHelpers';
import ItemStackMarker from './ItemStackMarker/ItemStackMarker';
import styles from './LocationMap.module.scss';
import NpcItemMarker from './NpcItemMarker/NpcItemMarker';
import TagPartnerButton from './TagPartnerButton/TagPartnerButton';
import TrainerMarker from './TrainerMarker/TrainerMarker';
import TransitionMarker from './TransitionMarker/TransitionMarker';

type LocationMapProps = {
    alt: string;
    // Where to center on first load (in % of the map), ahead of the selected
    // battle: the player's arrival point after a transition.
    arrivalPoint: { x: number; y: number } | undefined;
    battles?: Battle[];
    game: Game;
    id?: string;
    isTagPartnerSelected?: boolean;
    items: LocationItem[];
    map: StaticImageData;
    mapAnchor: MapAnchor;
    onBattleClick: (battle: Battle) => void;
    onTagPartnerClick?: () => void;
    onTransitionClick: (transition: MapTransition) => void;
    priority: boolean;
    selectedBattle?: Battle;
    tagPartnerBattleKey?: string;
    transitions: MapTransition[];
};

const LocationMap: React.FC<LocationMapProps> = ({
    alt,
    arrivalPoint,
    battles = [],
    game,
    id,
    isTagPartnerSelected,
    items,
    map,
    mapAnchor,
    onBattleClick,
    onTagPartnerClick,
    onTransitionClick,
    priority,
    selectedBattle,
    tagPartnerBattleKey,
    transitions,
}) => {
    // -------------------------------------------------------------------------
    // CONSTANTS
    // -------------------------------------------------------------------------

    // Slack (2rem) reserved on all four sides of the image inside the
    // clipped viewport, so a marker anchored at an edge/corner (plus its
    // boss/miniboss badge, which itself extends further past the
    // marker's own edge) isn't cut off by the viewport's overflow.
    const EDGE_BUFFER_PX = 32;

    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [pan, setPan] = useState({ x: 0, y: 0 });
    // Seeded as `null` rather than `map`, so the `map !== prevMap` check
    // below is true on the very first render too, centering the map
    // immediately instead of only on a later map change.
    const [prevMap, setPrevMap] = useState<StaticImageData | null>(null);
    const [prevSelectedBattle, setPrevSelectedBattle] = useState<
        Battle | undefined
    >(undefined);
    const [pendingCenter, setPendingCenter] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

    // -------------------------------------------------------------------------
    // HOOKS
    // -------------------------------------------------------------------------

    const settings = useSyncExternalStore(
        SettingsHelpers.subscribe,
        SettingsHelpers.getSnapshot,
        SettingsHelpers.getServerSnapshot
    );
    const viewportRef = useRef<HTMLDivElement>(null);
    const dragOriginRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

    // -------------------------------------------------------------------------
    // COMPUTATIONS
    // -------------------------------------------------------------------------

    const clampPanAxis = (
        pan: number,
        viewportLength: number,
        mapLength: number
    ): number => {
        if (mapLength <= viewportLength)
            return (viewportLength - mapLength) / 2;
        return Math.min(0, Math.max(viewportLength - mapLength, pan));
    };

    // The pan that centers a point (in % of the map) in the viewport.
    const getPanCenteredOn = (point: {
        x: number;
        y: number;
    }): { x: number; y: number } => ({
        x: clampPanAxis(
            effectiveViewportWidth / 2 - (point.x / 100) * map.width,
            effectiveViewportWidth,
            map.width
        ),
        y: clampPanAxis(
            effectiveViewportHeight / 2 - (point.y / 100) * map.height,
            effectiveViewportHeight,
            map.height
        ),
    });

    // The pan that puts mapAnchor's edge/corner flush against the
    // viewport, before clampPanAxis centers it back if the map is
    // actually smaller than the viewport on that axis.
    const getAnchorPan = (anchor: MapAnchor): { x: number; y: number } => {
        const left = 0;
        const right = effectiveViewportWidth - map.width;
        const top = 0;
        const bottom = effectiveViewportHeight - map.height;
        const centerX = (effectiveViewportWidth - map.width) / 2;
        const centerY = (effectiveViewportHeight - map.height) / 2;

        switch (anchor) {
            case MapAnchor.Top:
                return { x: centerX, y: top };
            case MapAnchor.Bottom:
                return { x: centerX, y: bottom };
            case MapAnchor.Left:
                return { x: left, y: centerY };
            case MapAnchor.Right:
                return { x: right, y: centerY };
            case MapAnchor.TopLeft:
                return { x: left, y: top };
            case MapAnchor.TopRight:
                return { x: right, y: top };
            case MapAnchor.BottomLeft:
                return { x: left, y: bottom };
            case MapAnchor.BottomRight:
                return { x: right, y: bottom };
            case MapAnchor.Center:
                return { x: centerX, y: centerY };
        }
    };

    const groupBySpot = <Item extends FieldItem | NpcItem>(
        spotted: Item[]
    ): Map<string, Item[]> => {
        const bySpot = new Map<string, Item[]>();
        spotted.forEach((item: Item) => {
            const spot = `${item.x}-${item.y}`;
            bySpot.set(spot, [...(bySpot.get(spot) ?? []), item]);
        });
        return bySpot;
    };

    const isFieldItem = (item: LocationItem): item is FieldItem =>
        'hidden' in item;

    const isNpcItem = (item: LocationItem): item is NpcItem => 'npc' in item;

    const isBattleRewardItem = (item: LocationItem): item is BattleRewardItem =>
        'battleKey' in item;

    // -------------------------------------------------------------------------
    // RENDERING
    // -------------------------------------------------------------------------

    // Items behind one door share a spot, so they share a block.
    const fieldItemsBySpot = groupBySpot(items.filter(isFieldItem));
    // One NPC can hand over several items, so those sharing a spot share a box.
    const npcItemsBySpot = groupBySpot(items.filter(isNpcItem));
    const rewardItems = items.filter(isBattleRewardItem);
    // One chip per marker kind present on this map. Each is backed by a
    // "hide-*" setting, so its choice persists across every map.
    const areBattlesShown = !settings['hide-battle-markers'];
    const areItemsShown = !settings['hide-item-markers'];
    const areWarpsShown = !settings['hide-warp-markers'];
    const markerKinds = [
        {
            count: battles.length,
            id: 'hide-battle-markers',
            isShown: areBattlesShown,
            label: 'Battles',
        },
        {
            count: items.length,
            id: 'hide-item-markers',
            isShown: areItemsShown,
            label: 'Items',
        },
        {
            count: transitions.length,
            id: 'hide-warp-markers',
            isShown: areWarpsShown,
            label: 'Warps',
        },
    ].filter((kind) => kind.count > 0);
    const hasMeasuredViewport =
        viewportSize.width > 0 || viewportSize.height > 0;
    // Both axes reserve EDGE_BUFFER_PX on each end for marker bleed (see
    // EDGE_BUFFER_PX above), so panning/centering math is done against
    // these shrunk dimensions, not the raw measurement.
    const effectiveViewportWidth = Math.max(
        0,
        viewportSize.width - EDGE_BUFFER_PX * 2
    );
    const effectiveViewportHeight = Math.max(
        0,
        viewportSize.height - EDGE_BUFFER_PX * 2
    );

    if (map !== prevMap) {
        setPrevMap(map);
        setPan({ x: 0, y: 0 });
        setPendingCenter(true);
    } else if (pendingCenter && hasMeasuredViewport && arrivalPoint) {
        // Wins over the default selected battle, which is marked as seen so
        // it can't re-center the map afterwards.
        setPendingCenter(false);
        setPrevSelectedBattle(selectedBattle);
        setPan(getPanCenteredOn(arrivalPoint));
    } else if (selectedBattle !== prevSelectedBattle && hasMeasuredViewport) {
        setPrevSelectedBattle(selectedBattle);
        setPendingCenter(false);
        setPan(
            selectedBattle
                ? getPanCenteredOn(selectedBattle)
                : getAnchorPan(mapAnchor)
        );
    } else if (pendingCenter && hasMeasuredViewport && !selectedBattle) {
        setPendingCenter(false);
        setPan(getAnchorPan(mapAnchor));
    }

    const displayPan = {
        x: clampPanAxis(pan.x, effectiveViewportWidth, map.width),
        y: clampPanAxis(pan.y, effectiveViewportHeight, map.height),
    };

    // -------------------------------------------------------------------------
    // EFFECTS
    // -------------------------------------------------------------------------

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        const observer = new ResizeObserver(([entry]) => {
            setViewportSize({
                width: entry.contentRect.width,
                height: entry.contentRect.height,
            });
        });
        observer.observe(viewport);

        return () => observer.disconnect();
    }, []);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    const handleMarkerKindClick = async (
        id: string,
        isShown: boolean
    ): Promise<void> => {
        await SettingsHelpers.saveSetting(id, isShown);
    };

    const handlePointerDown = (
        event: React.PointerEvent<HTMLDivElement>
    ): void => {
        if ((event.target as HTMLElement).closest('button')) return;

        dragOriginRef.current = {
            x: event.clientX,
            y: event.clientY,
            panX: displayPan.x,
            panY: displayPan.y,
        };
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLDivElement>
    ): void => {
        if (!isDragging) return;

        const origin = dragOriginRef.current;
        setPan({
            x: clampPanAxis(
                origin.panX + (event.clientX - origin.x),
                effectiveViewportWidth,
                map.width
            ),
            y: clampPanAxis(
                origin.panY + (event.clientY - origin.y),
                effectiveViewportHeight,
                map.height
            ),
        });
    };

    const handlePointerUp = (
        event: React.PointerEvent<HTMLDivElement>
    ): void => {
        if (!isDragging) return;

        setIsDragging(false);
        event.currentTarget.releasePointerCapture(event.pointerId);
    };

    // Fires whenever pointer capture ends for any reason (pointerup,
    // pointercancel, or the button being released outside the browser
    // window, which never delivers a pointerup to this element at all).
    // Relying on handlePointerUp alone leaves isDragging stuck true when
    // the release happens off-window.
    const handleLostPointerCapture = (): void => {
        setIsDragging(false);
    };

    // -------------------------------------------------------------------------
    // MARKUP
    // -------------------------------------------------------------------------

    return (
        <div className={styles['location-map']} id={id}>
            <div className={styles.header}>
                <span className={styles.label}>Map</span>
                <div className={styles.filters}>
                    {markerKinds.map((kind) => (
                        <button
                            aria-pressed={kind.isShown}
                            className={[
                                styles.filter,
                                kind.isShown && styles['filter--active'],
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            key={kind.id}
                            onClick={() =>
                                handleMarkerKindClick(kind.id, kind.isShown)
                            }
                            type="button"
                        >
                            {kind.label}
                        </button>
                    ))}
                </div>
            </div>
            <div
                className={[
                    styles.viewport,
                    isDragging && styles['viewport--dragging'],
                ]
                    .filter(Boolean)
                    .join(' ')}
                onLostPointerCapture={handleLostPointerCapture}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                ref={viewportRef}
                style={{ height: map.height + EDGE_BUFFER_PX * 2 }}
            >
                <div
                    className={styles.image}
                    style={
                        {
                            '--pan-x': `${displayPan.x + EDGE_BUFFER_PX}px`,
                            '--pan-y': `${displayPan.y + EDGE_BUFFER_PX}px`,
                        } as React.CSSProperties
                    }
                >
                    <Image
                        alt={alt}
                        draggable={false}
                        priority={priority}
                        src={map}
                        unoptimized
                    />
                    {areWarpsShown &&
                        transitions.map((transition) => (
                            <TransitionMarker
                                key={`${transition.location}-${transition.subarea ?? ''}-${transition.x}-${transition.y}`}
                                mapHeight={map.height}
                                mapWidth={map.width}
                                onClick={onTransitionClick}
                                transition={transition}
                            />
                        ))}
                    {areItemsShown &&
                        Array.from(fieldItemsBySpot, ([spot, spotItems]) => (
                            <ItemStackMarker
                                game={game}
                                items={spotItems}
                                key={spot}
                            />
                        ))}
                    {areItemsShown &&
                        Array.from(npcItemsBySpot, ([spot, spotItems]) => (
                            <NpcItemMarker
                                game={game}
                                items={spotItems}
                                key={spot}
                                mapHeight={map.height}
                                mapWidth={map.width}
                            />
                        ))}
                    {areBattlesShown &&
                        battles.map((battle) => (
                            <TrainerMarker
                                game={game}
                                isSelected={selectedBattle === battle}
                                key={BattleHelpers.getBattleKey(battle)}
                                mapHeight={map.height}
                                mapWidth={map.width}
                                onClick={onBattleClick}
                                rewardItems={
                                    areItemsShown
                                        ? rewardItems.filter(
                                              (item) =>
                                                  item.battleKey ===
                                                  battle.battleKey
                                          )
                                        : []
                                }
                                trainer={battle}
                            />
                        ))}
                </div>
                {tagPartnerBattleKey && (
                    <TagPartnerButton
                        battleKey={tagPartnerBattleKey}
                        game={game}
                        isSelected={!!isTagPartnerSelected}
                        onClick={onTagPartnerClick ?? (() => {})}
                    />
                )}
            </div>
        </div>
    );
};

export default LocationMap;
