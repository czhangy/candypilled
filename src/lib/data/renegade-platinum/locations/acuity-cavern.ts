import { acuityCavern } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ACUITY_CAVERN: Location = {
    name: 'Acuity Cavern',
    map: acuityCavern,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'acuity-cavern',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Volkner' }],
    transitions: [
        { height: 32, location: 'Lake Acuity', width: 32, x: 50, y: 94.14 },
    ],
};

export default ACUITY_CAVERN;
