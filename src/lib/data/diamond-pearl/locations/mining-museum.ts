import { miningMuseum } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const MINING_MUSEUM: Location = {
    name: 'Mining Museum',
    map: miningMuseum,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'oreburgh-city',
    methodSplits: [{ method: EncounterMethod.Fossil, split: 'Maylene' }],
    transitions: [
        { height: 32, location: 'Oreburgh City', width: 32, x: 22.5, y: 72.8 },
    ],
};

export default MINING_MUSEUM;
