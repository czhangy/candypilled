import { miningMuseum } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MINING_MUSEUM: Location = {
    name: 'Mining Museum',
    map: miningMuseum,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'mining-museum',
    methodSplits: [{ method: EncounterMethod.Fossil, split: 'Fantina' }],
    transitions: [
        {
            height: 32,
            location: 'Oreburgh City',
            subarea: 'City',
            width: 32,
            x: 22.87,
            y: 72.7,
        },
    ],
};

export default MINING_MUSEUM;
