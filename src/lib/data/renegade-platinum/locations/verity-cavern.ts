import { verityCavern } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERITY_CAVERN: Location = {
    name: 'Verity Cavern',
    map: verityCavern,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'verity-cavern',
    methodSplits: [{ method: EncounterMethod.Static, split: 'Volkner' }],
    transitions: [
        {
            height: 32,
            location: 'Lake Verity',
            subarea: 'Post-Byron',
            width: 32,
            x: 49.89,
            y: 95.7,
        },
    ],
};

export default VERITY_CAVERN;
