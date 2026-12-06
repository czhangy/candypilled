import { lakeAcuity } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAKE_ACUITY: Location = {
    name: 'Lake Acuity',
    map: lakeAcuity,
    mapAnchor: MapAnchor.BottomLeft,
    encountersKey: 'lake-acuity-area',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Volkner' },
        { method: EncounterMethod.Surf, split: 'Volkner' },
        { method: EncounterMethod.GoodRod, split: 'Volkner' },
        { method: EncounterMethod.OldRod, split: 'Volkner' },
    ],
    transitions: [
        {
            height: 32,
            location: 'Acuity Cavern',
            width: 32,
            x: 46.81,
            y: 58.92,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Acuity Lakefront',
            width: 752,
            x: 50,
            y: 101.64,
        },
    ],
};

export default LAKE_ACUITY;
