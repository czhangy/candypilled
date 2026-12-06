import { desertRuins } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DESERT_RUINS: Location = {
    name: 'Desert Ruins',
    map: desertRuins,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'desert-ruins',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Juan' }],
    transitions: [
        {
            height: 32,
            location: 'Route 111',
            subarea: 'Desert',
            width: 32,
            x: 50.0,
            y: 91.4,
        },
    ],
};

export default DESERT_RUINS;
