import { berryForest } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BERRY_FOREST: Location = {
    name: 'Berry Forest',
    encountersKey: 'three-island-berry-forest',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Giovanni' },
        { method: EncounterMethod.Surf, split: 'Giovanni' },
        { method: EncounterMethod.OldRod, split: 'Giovanni' },
        { method: EncounterMethod.GoodRod, split: 'Giovanni' },
        { method: EncounterMethod.SuperRod, split: 'Giovanni' },
        { method: EncounterMethod.Static, split: 'Giovanni' },
    ],
    map: berryForest,
    mapAnchor: MapAnchor.BottomRight,
    items: [
        { count: 1, hidden: false, slug: 'max-ether', x: 21.93, y: 11.7 },
        { count: 1, hidden: false, slug: 'full-heal', x: 48.25, y: 24.47 },
        { count: 1, hidden: false, slug: 'max-elixir', x: 21.93, y: 92.55 },
        { count: 1, hidden: true, slug: 'razz-berry', x: 55.26, y: 54.26 },
        { count: 1, hidden: true, slug: 'bluk-berry', x: 27.19, y: 32.98 },
        { count: 1, hidden: true, slug: 'nanab-berry', x: 44.74, y: 52.13 },
        { count: 1, hidden: true, slug: 'wepear-berry', x: 20.18, y: 52.13 },
        { count: 1, hidden: true, slug: 'oran-berry', x: 65.79, y: 39.36 },
        { count: 1, hidden: true, slug: 'cheri-berry', x: 25.44, y: 50.0 },
        { count: 1, hidden: true, slug: 'chesto-berry', x: 83.33, y: 11.7 },
        { count: 1, hidden: true, slug: 'pecha-berry', x: 13.16, y: 64.89 },
        { count: 1, hidden: true, slug: 'rawst-berry', x: 28.95, y: 11.7 },
        { count: 1, hidden: true, slug: 'aspear-berry', x: 44.74, y: 13.83 },
        { count: 1, hidden: true, slug: 'persim-berry', x: 81.58, y: 69.15 },
        { count: 1, hidden: true, slug: 'pinap-berry', x: 76.32, y: 35.11 },
        { count: 1, hidden: true, slug: 'lum-berry', x: 14.91, y: 11.7 },
        { count: 1, npc: true, slug: 'iapapa-berry', x: 7.89, y: 17.55 },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Bond Bridge',
            width: 912,
            x: 50.0,
            y: 101.33,
        },
    ],
};

export default BERRY_FOREST;
