import { islandCave } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ISLAND_CAVE: Location = {
    name: 'Island Cave',
    map: islandCave,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'island-cave',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Juan' }],
    transitions: [
        { height: 32, location: 'Route 105', width: 32, x: 50.0, y: 91.4 },
    ],
};

export default ISLAND_CAVE;
